import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { build } from 'esbuild';

// Bundle the real contact endpoint with a stand-in for the Workers bindings.
const { outputFiles } = await build({
  entryPoints: ['src/pages/api/contact.ts'], bundle: true, write: false,
  platform: 'node', format: 'esm',
  plugins: [{ name: 'workers', setup(builder) {
    builder.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: 'workers', namespace: 'test' }));
    builder.onLoad({ filter: /.*/, namespace: 'test' }, () => ({ contents: 'export const env = globalThis.testEnv;' }));
  } }]
});

const rows = [];
const emails = [];
let dbDown = false;
const statement = (sql, values = []) => ({
  bind: (...next) => statement(sql, next),
  async run() {
    if (dbDown) throw new Error('D1 down');
    if (/^\s*INSERT INTO form_submissions/.test(sql)) {
      const [source, firstName, lastName, email, phone, payload] = values;
      rows.push({ source, firstName, lastName, email, phone, payload: JSON.parse(payload), status: values[8], detail: values[9] });
      return { meta: { last_row_id: rows.length } };
    }
    if (/^\s*UPDATE form_submissions/.test(sql)) Object.assign(rows[values[2] - 1], { status: values[0], detail: values[1] });
    return {};
  },
});
globalThis.testEnv = { RESEND_API_KEY: 'test', DB: { prepare: (sql) => statement(sql), batch: async () => [] } };
globalThis.fetch = async (url, init) => { emails.push(JSON.parse(init.body)); return new Response('{}'); };
console.error = () => {};
const { POST } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);

const lead = { firstName: 'Pat', lastName: 'Doe', email: 'pat@example.com', phone: '3035550100' };
const send = async (body, type = 'application/json') => {
  rows.length = 0; emails.length = 0;
  return POST({ request: new Request('https://newleafhearing.com/api/contact', {
    method: 'POST', headers: { 'Content-Type': type },
    body: type === 'application/json' ? JSON.stringify(body) : new URLSearchParams(body).toString(),
  }) });
};

test('a normal lead is saved and emailed', async () => {
  const response = await send(lead);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, 'sent');
  assert.equal(emails.length, 1);
});

test('a filled honeypot is saved flagged, not emailed, and reported as blocked', async () => {
  const response = await send({ ...lead, website: 'https://autofilled.example' });
  assert.deepEqual(await response.json(), { ok: true, blocked: true });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].email, 'pat@example.com');
  assert.equal(rows[0].payload.extra, '[BLOCKED: honeypot]');
  assert.equal(rows[0].status, 'blocked');
  assert.equal(emails.length, 0);
});

test('a marketing pitch is inserted as blocked before any notification', async () => {
  const response = await send({ ...lead, message: 'Website Marketing Audit for $195' });
  assert.deepEqual(await response.json(), { ok: true, blocked: true });
  assert.equal(rows[0].status, 'blocked');
  assert.match(rows[0].detail, /marketing-audit/);
  assert.equal(emails.length, 0);
});

test('a honeypot submission with missing fields is still saved', async () => {
  await send({ website: 'x', phone: '3035550100' });
  assert.equal(rows.length, 1);
});

test('a flagged submission that cannot be saved is not reported as sent', async () => {
  dbDown = true;
  const response = await send({ ...lead, website: 'x' });
  dbDown = false;
  assert.equal(response.status, 500);
});

test('a form post without JavaScript gets a readable page', async () => {
  const form = 'application/x-www-form-urlencoded';
  const sent = await send(lead, form);
  assert.equal(sent.status, 200);
  assert.match(sent.headers.get('Content-Type'), /text\/html/);
  assert.match(await sent.text(), /message has been sent/);
  assert.equal(emails.length, 1);
  const invalid = await send({ ...lead, email: 'nope' }, form);
  assert.equal(invalid.status, 400);
  assert.match(await invalid.text(), /valid email address/);
});

test('only phone taps are counted from clicks and frame messages', () => {
  const listeners = {};
  const on = (type, handler) => { listeners[type] = handler; };
  const window = { location: { href: 'https://newleafhearing.com/' }, addEventListener: on };
  vm.runInNewContext(readFileSync('public/assets/lead-tracking.js', 'utf8'), { window, document: { addEventListener: on } });
  const click = (href) => {
    const link = { getAttribute: () => href, textContent: 'Book' };
    listeners.click({ target: { closest: (selector) => (selector.includes('tel:') && !href.startsWith('tel:') ? null : link) } });
  };
  click('/schedule-appointment/');
  listeners.message?.({ origin: 'https://scheduling.suno.care', data: { type: 'suno:scheduler:redirect', url: '/booking' } });
  assert.equal(window.dataLayer, undefined);
  click('tel:3036395323');
  assert.deepEqual(Array.from(window.dataLayer, (args) => args[1]), ['click_phone_number']);
});
