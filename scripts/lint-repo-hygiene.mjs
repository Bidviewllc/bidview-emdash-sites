#!/usr/bin/env node
/**
 * Repository hygiene linter for bidview-emdash-sites.
 * Pure Node 22 ESM, zero external dependencies.
 *
 * Enforces:
 * 1. Zero departed staff names in active docs, configs, and workflows.
 * 2. Zero duplicated or site-nested `.agents/skills/**` bundles (and zero inactive nested `sites/*\/.github/workflows/`).
 * 3. Zero unresolved git symlink stubs (1-line plain path files like `AGENTS.md` or `../.agents/skills`).
 * 4. Zero broken relative markdown links in active `.md` docs.
 * 5. `CLAUDE.md` <-> `AGENTS.md` pointer-stub parity.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  ".astro",
  ".wrangler",
  ".emdash",
  ".vite",
]);

export const DEPARTED_STAFF_RE = /\b(Marj|Maria|Annavi|Mary|Ralf|Chris)\b/i;

// Known non-staff client entities (Florida location & client audiologists)
// that legitimately share a first name with departed staff.
const CLIENT_PROPER_NOUN_ALLOWLIST = [
  /\bAve\s+Maria\b/gi,
  /\bDr\.\s+Chris\s+Duhon\b/gi,
  /\bDr\.\s+Maria\s+Alvarez\b/gi,
];

const SELF_ROSTER_EXCLUDE = new Set([
  "scripts/lint-repo-hygiene.mjs",
  "scripts/lint-repo-hygiene.test.mjs",
]);

const LINK_RE = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const REPO_FILE_EXT_RE = /\.(md|mjs|cjs|js|ts|tsx|yml|yaml|json|jsonc|toml|astro|css|html)$/i;

function toPosix(p) {
  return p.split(path.sep).join("/");
}

function walkFiles(rootDir) {
  const files = [];
  const dirs = new Set([""]);

  function walk(absDir, relDir) {
    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        const nextRel = relDir ? `${relDir}/${entry.name}` : entry.name;
        dirs.add(nextRel);
        walk(path.join(absDir, entry.name), nextRel);
      } else if (entry.isFile() || entry.isSymbolicLink()) {
        const nextRel = relDir ? `${relDir}/${entry.name}` : entry.name;
        files.push({
          rel: nextRel,
          abs: path.join(absDir, entry.name),
          isSymlink: entry.isSymbolicLink(),
        });
      }
    }
  }

  walk(rootDir, "");
  return { files, dirs };
}

function isClientPreviewDoc(rel) {
  return /^sites\/[^/]+\/content-updates\/.+\.preview\.md$/i.test(rel);
}

function isActiveRosterTarget(rel) {
  if (SELF_ROSTER_EXCLUDE.has(rel)) return false;
  if (isClientPreviewDoc(rel)) return false;
  if (/\.md$/i.test(rel)) return true;
  if (/^\.github\/workflows\/.+\.ya?ml$/i.test(rel)) return true;
  if (/(^|\/)wrangler\.[^/]+$/i.test(rel)) return true;
  if (/^scripts\/.+\.(mjs|cjs|js|ts)$/i.test(rel)) return true;
  if (/^workers\/[^/]+\/package\.json$/i.test(rel)) return true;
  if (rel === "package.json") return true;
  return false;
}

function maskClientProperNouns(line) {
  let out = line;
  for (const re of CLIENT_PROPER_NOUN_ALLOWLIST) {
    out = out.replace(re, "");
  }
  return out;
}

function stripMarkdownCode(content) {
  const lines = content.split(/\r?\n/);
  let inFence = false;
  let fenceChar = "";
  return lines.map((line) => {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const ch = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = ch;
      } else if (ch === fenceChar) {
        inFence = false;
        fenceChar = "";
      }
      return "";
    }
    if (inFence) return "";
    return line.replace(/`[^`]*`/g, "");
  });
}

function isUnresolvedSymlinkStub(rel, rawText, absFile, isSymlink) {
  if (isSymlink) return false;
  if (rawText.length === 0 || rawText.length > 260) return false;

  const trimmed = rawText.trim();
  if (!trimmed || /[\r\n]/.test(trimmed)) return false;
  if (trimmed.startsWith("@") || trimmed.startsWith("#")) return false;

  // Check agent/config/doc locations where Windows checkouts turn symlinks into 1-line path files
  const inAgentConfig = /(^|\/)(\.claude|\.agents|\.cursor)\//.test(rel);
  const isDocFile = /\.md$/i.test(rel);
  if (!inAgentConfig && !isDocFile) return false;

  // Pattern 1: relative path traversal stub (e.g., `../.agents/skills`, `./AGENTS.md`)
  if (/^\.\.?\/[^\s]+$/.test(trimmed)) return true;

  // Pattern 2: bare filename stub inside a markdown or agent file (e.g., `AGENTS.md` in `CLAUDE.md`)
  if (/^[A-Za-z0-9._/-]+\.(md|json|ya?ml|mjs|cjs|js|ts)$/.test(trimmed) && !/\s/.test(trimmed)) {
    return true;
  }

  // Pattern 3: single-line pathless name inside .claude/.agents/.cursor resolving to an existing target
  if (inAgentConfig && !/\s/.test(trimmed)) {
    const candidate = path.resolve(path.dirname(absFile), trimmed);
    if (fs.existsSync(candidate)) return true;
  }

  return false;
}

export function lintRepo(rootDir) {
  const absRoot = path.resolve(rootDir);
  const { files, dirs } = walkFiles(absRoot);
  const fileSet = new Set(files.map((f) => f.rel));
  const violations = [];

  const stats = {
    totalFilesScanned: files.length,
    rosterFilesChecked: 0,
    markdownDocsChecked: 0,
    agentsMdCount: 0,
    claudeMdCount: 0,
  };

  // Track `.agents/skills` bundle roots
  const agentSkillsRoots = new Set();

  for (const file of files) {
    const { rel, abs, isSymlink } = file;

    // Rule 2a: Detect `.agents/skills/**` bundles
    const skillsMatch = rel.match(/^(.*?\.agents\/skills)\//);
    if (skillsMatch) {
      agentSkillsRoots.add(skillsMatch[1]);
    }

    // Rule 2b: Inactive nested GitHub Actions workflows under sites/
    if (/^sites\/.+\/\.github\/workflows\/.+\.ya?ml$/i.test(rel)) {
      violations.push({
        rule: "inactive-nested-workflow",
        file: rel,
        line: 1,
        message: "GitHub Actions ignores nested workflow files under sites/; move to root .github/workflows/ or remove.",
      });
    }

    const needsRead =
      isActiveRosterTarget(rel) ||
      /\.md$/i.test(rel) ||
      /(^|\/)(\.claude|\.agents|\.cursor)\//.test(rel);

    if (!needsRead) continue;

    let raw;
    try {
      raw = fs.readFileSync(abs, "utf8");
    } catch {
      continue;
    }

    // Rule 3: Unresolved git symlink stubs
    if (isUnresolvedSymlinkStub(rel, raw, abs, isSymlink)) {
      violations.push({
        rule: "unresolved-symlink-stub",
        file: rel,
        line: 1,
        message: `File appears to be an unresolved plain-text symlink stub (${JSON.stringify(raw.trim())}). Use '@AGENTS.md' for CLAUDE.md pointers or remove the broken stub.`,
      });
    }

    // Rule 1: Zero departed staff in active docs/configs/workflows
    if (isActiveRosterTarget(rel)) {
      stats.rosterFilesChecked++;
      const lines = raw.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const cleaned = maskClientProperNouns(lines[i]);
        const match = cleaned.match(DEPARTED_STAFF_RE);
        if (match) {
          violations.push({
            rule: "departed-staff",
            file: rel,
            line: i + 1,
            message: `Departed staff name "${match[1]}" found in active file.`,
          });
        }
      }
    }

    // Rule 4: Zero broken relative markdown links in active .md docs
    if (/\.md$/i.test(rel) && !isClientPreviewDoc(rel)) {
      stats.markdownDocsChecked++;
      const cleanedLines = stripMarkdownCode(raw);
      for (let i = 0; i < cleanedLines.length; i++) {
        const line = cleanedLines[i];
        LINK_RE.lastIndex = 0;
        let m;
        while ((m = LINK_RE.exec(line)) !== null) {
          let target = m[1].trim();
          if (/^(https?:|mailto:|tel:|data:|javascript:|#)/i.test(target)) continue;
          target = target.split("#")[0].split("?")[0];
          if (!target) continue;

          try {
            target = decodeURIComponent(target);
          } catch {
            // keep original target if malformed URI encoding
          }

          let resolvedRel;
          if (target.startsWith("/")) {
            // Only validate repo-root paths that explicitly target repo files (not live website URL routes)
            if (!REPO_FILE_EXT_RE.test(target)) continue;
            resolvedRel = target.replace(/^\/+/, "");
          } else {
            const baseDir = path.posix.dirname(rel);
            resolvedRel = path.posix.normalize(
              baseDir === "." ? target : path.posix.join(baseDir, target)
            );
          }

          const normalizedDir = resolvedRel.replace(/\/+$/, "");
          const exists =
            fileSet.has(resolvedRel) ||
            dirs.has(normalizedDir) ||
            fs.existsSync(path.resolve(absRoot, resolvedRel));

          if (!exists) {
            violations.push({
              rule: "broken-markdown-link",
              file: rel,
              line: i + 1,
              message: `Broken relative markdown link "${m[1]}" (resolved to "${resolvedRel}").`,
            });
          }
        }
      }
    }

    // Rule 5: CLAUDE.md <-> AGENTS.md parity
    const baseName = path.posix.basename(rel);
    const dirName = path.posix.dirname(rel);
    const siblingPath = (name) => (dirName === "." ? name : `${dirName}/${name}`);

    if (baseName === "CLAUDE.md") {
      stats.claudeMdCount++;
      const agentsRel = siblingPath("AGENTS.md");
      if (!fileSet.has(agentsRel)) {
        violations.push({
          rule: "claude-agents-parity",
          file: rel,
          line: 1,
          message: `CLAUDE.md has no sibling ${agentsRel}.`,
        });
      }
      const normalized = raw.replace(/\r\n/g, "\n");
      if (normalized !== "@AGENTS.md\n" && normalized !== "@AGENTS.md") {
        violations.push({
          rule: "claude-agents-parity",
          file: rel,
          line: 1,
          message: `CLAUDE.md must be a thin '@AGENTS.md' pointer stub (found ${Buffer.byteLength(raw)} bytes).`,
        });
      }
    }

    if (baseName === "AGENTS.md") {
      stats.agentsMdCount++;
      const claudeRel = siblingPath("CLAUDE.md");
      if (!fileSet.has(claudeRel)) {
        violations.push({
          rule: "claude-agents-parity",
          file: rel,
          line: 1,
          message: `AGENTS.md is missing sibling ${claudeRel} ('@AGENTS.md' pointer stub).`,
        });
      }
      if (raw.trim().length === 0) {
        violations.push({
          rule: "claude-agents-parity",
          file: rel,
          line: 1,
          message: "AGENTS.md must not be empty.",
        });
      }
    }
  }

  // Evaluate Rule 2a results
  const sortedSkillsRoots = [...agentSkillsRoots].sort();
  for (const sr of sortedSkillsRoots) {
    if (sr.startsWith("sites/")) {
      violations.push({
        rule: "duplicate-agents-skills",
        file: sr,
        line: 1,
        message: "Site-nested .agents/skills/ bundle found; upstream EmDash template skills must not be duplicated under sites/.",
      });
    }
  }
  if (sortedSkillsRoots.length > 1) {
    violations.push({
      rule: "duplicate-agents-skills",
      file: sortedSkillsRoots.join(", "),
      line: 1,
      message: `Found ${sortedSkillsRoots.length} duplicate .agents/skills/ trees; at most one canonical tree is allowed.`,
    });
  }

  return { ok: violations.length === 0, violations, stats };
}

function main() {
  const args = process.argv.slice(2);
  let rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const rootIdx = args.indexOf("--root");
  if (rootIdx !== -1 && args[rootIdx + 1]) {
    rootDir = path.resolve(args[rootIdx + 1]);
  }

  const result = lintRepo(rootDir);
  if (result.ok) {
    console.log(
      `PASS repo-hygiene: 0 violations (${result.stats.totalFilesScanned} files scanned, ` +
        `${result.stats.rosterFilesChecked} roster targets, ${result.stats.markdownDocsChecked} active .md docs, ` +
        `${result.stats.agentsMdCount} AGENTS.md / ${result.stats.claudeMdCount} CLAUDE.md pairs).`
    );
    process.exit(0);
  }

  console.error(`FAIL repo-hygiene: ${result.violations.length} violation(s) found:`);
  for (const v of result.violations) {
    console.error(`  [${v.rule}] ${v.file}:${v.line} — ${v.message}`);
  }
  process.exit(1);
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : "";
if (invokedPath === fileURLToPath(import.meta.url)) {
  main();
}
