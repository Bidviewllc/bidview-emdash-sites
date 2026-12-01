// Builds and deploys the site overhaul PREVIEW Worker (wrangler env "overhaul").
//
//   node scripts/deploy-overhaul.mjs            build, check, deploy
//   node scripts/deploy-overhaul.mjs --build    build and check only
//
// "bidviewmarketing-staging" is the LIVE Worker. This script refuses to deploy
// unless the built config names the preview Worker and its own database, so a
// preview build can never land on the live site.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const PREVIEW_NAME = 'bidviewmarketing-overhaul';
const PREVIEW_DB = 'bidviewmarketing-overhaul';
const buildOnly = process.argv.includes('--build');
const env = { ...process.env, CLOUDFLARE_ENV: 'overhaul' };
const run = (cmd) => execSync(cmd, { stdio: 'inherit', env });

run('node content-brief/validate.mjs --strict');
// Astro 7 needs Node >= 22.23.4. On an older Node, run the build on a Node
// binary fetched through npm (nothing is installed globally).
const [maj, min, pat] = process.versions.node.split('.').map(Number);
const nodeOk = maj > 22 || (maj === 22 && (min > 23 || (min === 23 && pat >= 4)));
run(nodeOk ? 'npx astro build' : 'npx -y -p "node@>=22.23.4 <23" node node_modules/astro/bin/astro.mjs build');

const built = JSON.parse(readFileSync('dist/server/wrangler.json', 'utf8'));
const db = built.d1_databases?.[0]?.database_name;
if (built.name !== PREVIEW_NAME || db !== PREVIEW_DB) {
  console.error(`REFUSING TO DEPLOY: built config is name="${built.name}", db="${db}". Expected ${PREVIEW_NAME}.`);
  process.exit(1);
}
if (built.routes?.length) {
  console.error('REFUSING TO DEPLOY: the preview config has routes.');
  process.exit(1);
}
console.log(`Built config OK: ${built.name} / ${db}`);
if (buildOnly) process.exit(0);

run('npx wrangler deploy');
