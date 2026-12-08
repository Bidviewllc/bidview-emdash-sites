import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { lintRepo } from "./lint-repo-hygiene.mjs";

function withTempRepo(files, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "emdash-hygiene-test-"));
  try {
    for (const [rel, content] of Object.entries(files)) {
      const full = path.join(dir, rel);
      fs.mkdirSync(path.dirname(full), { recursive: true });
      fs.writeFileSync(full, content, "utf8");
    }
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function baseCleanRepo() {
  return {
    "AGENTS.md": "# Repo Guide\nSee [README.md](README.md).\n",
    "CLAUDE.md": "@AGENTS.md\n",
    "README.md": "# Bidview EmDash Sites\n",
    ".github/workflows/ci.yml": "name: CI\non: [pull_request]\n",
  };
}

test("passes on a clean repository with valid parity, links, and active staff", () => {
  withTempRepo(
    {
      ...baseCleanRepo(),
      "sites/demo/AGENTS.md": "# Demo\nMaintained by Vince and Liz.\n",
      "sites/demo/CLAUDE.md": "@AGENTS.md\n",
      "sites/demo/content-updates/2026-10-old.preview.md":
        "Approved by Annavi 2026-10-01. See [Hearing Test](/hearing-test/).\n",
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, true, JSON.stringify(res.violations));
      assert.equal(res.stats.agentsMdCount, 2);
      assert.equal(res.stats.claudeMdCount, 2);
    }
  );
});

test("flags departed staff names in active docs, configs, and workflows", () => {
  withTempRepo(
    {
      ...baseCleanRepo(),
      "README.md": "# Guide\nPing Marj or Ralf for deploy approvals.\n",
      ".github/workflows/ci.yml": "# Owner: Annavi\nname: CI\n",
      "sites/demo/wrangler.jsonc": '// Owner: Maria\n{"name":"demo"}\n',
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, false);
      const staffViolations = res.violations.filter((v) => v.rule === "departed-staff");
      assert.equal(staffViolations.length, 3);
      assert.ok(staffViolations.some((v) => v.file === "README.md"));
      assert.ok(staffViolations.some((v) => v.file === ".github/workflows/ci.yml"));
      assert.ok(staffViolations.some((v) => v.file === "sites/demo/wrangler.jsonc"));
    }
  );
});

test("allows explicit client proper nouns (Ave Maria, Dr. Chris Duhon, Dr. Maria Alvarez) while still catching bare departed names", () => {
  withTempRepo(
    {
      ...baseCleanRepo(),
      "README.md": "Locations: Ave Maria, FL. Providers: Dr. Chris Duhon and Dr. Maria Alvarez.\n",
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, true, JSON.stringify(res.violations));
    }
  );

  withTempRepo(
    {
      ...baseCleanRepo(),
      "README.md": "Ask Chris to approve this deploy.\n",
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, false);
      assert.ok(res.violations.some((v) => v.rule === "departed-staff" && v.file === "README.md"));
    }
  );
});

test("flags site-nested and duplicated .agents/skills bundles and nested workflows", () => {
  withTempRepo(
    {
      ...baseCleanRepo(),
      "sites/a/.agents/skills/emdash/SKILL.md": "# Skill\n",
      "sites/b/.agents/skills/emdash/SKILL.md": "# Skill\n",
      "sites/a/.github/workflows/deploy.yml": "name: Deploy\n",
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, false);
      const skillViolations = res.violations.filter((v) => v.rule === "duplicate-agents-skills");
      assert.ok(skillViolations.length >= 2);
      assert.ok(res.violations.some((v) => v.rule === "inactive-nested-workflow"));
    }
  );
});

test("flags unresolved plain-text git symlink stubs (like '../.agents/skills' or bare 'AGENTS.md')", () => {
  withTempRepo(
    {
      ...baseCleanRepo(),
      "sites/harness/.claude/skills": "../.agents/skills\n",
      "sites/harness/AGENTS.md": "# Harness\n",
      "sites/harness/CLAUDE.md": "AGENTS.md",
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, false);
      const stubViolations = res.violations.filter((v) => v.rule === "unresolved-symlink-stub");
      assert.equal(stubViolations.length, 2);
      assert.ok(stubViolations.some((v) => v.file === "sites/harness/.claude/skills"));
      assert.ok(stubViolations.some((v) => v.file === "sites/harness/CLAUDE.md"));
    }
  );
});

test("flags broken relative markdown links while ignoring fenced code blocks and external URLs", () => {
  withTempRepo(
    {
      ...baseCleanRepo(),
      "README.md": [
        "# Docs",
        "Good external: [EmDash](https://emdashcms.com)",
        "Good relative: [Guide](AGENTS.md#section)",
        "Good website route: [Contact](/contact/)",
        "```md",
        "[Ignored Inside Fence](../missing-in-fence.md)",
        "```",
        "Bad relative: [Broken](../nonexistent.md)",
      ].join("\n"),
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, false);
      const linkViolations = res.violations.filter((v) => v.rule === "broken-markdown-link");
      assert.equal(linkViolations.length, 1);
      assert.equal(linkViolations[0].file, "README.md");
      assert.match(linkViolations[0].message, /\.\.\/nonexistent\.md/);
    }
  );
});

test("enforces bidirectional CLAUDE.md <-> AGENTS.md parity and thin '@AGENTS.md' pointer stubs", () => {
  withTempRepo(
    {
      ...baseCleanRepo(),
      "sites/only-agents/AGENTS.md": "# Site\n",
      "sites/only-claude/CLAUDE.md": "@AGENTS.md\n",
      "sites/bloated/AGENTS.md": "# Site\n",
      "sites/bloated/CLAUDE.md": "# Duplicated full diary content\n",
    },
    (dir) => {
      const res = lintRepo(dir);
      assert.equal(res.ok, false);
      const parity = res.violations.filter((v) => v.rule === "claude-agents-parity");
      assert.equal(parity.length, 3);
      assert.ok(parity.some((v) => v.file === "sites/only-agents/AGENTS.md"));
      assert.ok(parity.some((v) => v.file === "sites/only-claude/CLAUDE.md"));
      assert.ok(parity.some((v) => v.file === "sites/bloated/CLAUDE.md"));
    }
  );
});
