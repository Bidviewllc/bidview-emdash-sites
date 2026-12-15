// Node 24. Exercise the site handlers with synthetic submissions, local SQLite
// and fake mail bindings. No Worker credentials or network access required.
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { quarantineReason } from '../shared/contactSpam.mjs';

const stub = 'data:text/javascript,export const env = {};export class EmailMessage {}';
registerHooks({
  resolve(id, context, next) {
    if (['cloudflare:workers', 'cloudflare:email'].includes(id)) return { url: stub, shortCircuit: true };
    if (['../../lib/formSubmissions', '../../data/pricing'].includes(id)) return next(id + '.ts', context);
    return next(id, context);
  },
});
const { env } = await import(stub);
const pitch = 'Queremos publicar una noticia sobre su empresa en los periódicos digitales.';
const audit = 'Website Marketing Audit for $195';
const care = 'I found you on Google. Could I schedule a hearing test?';
const prospect = 'Can we schedule a call about your SEO services and get a free website audit?';
const identity = { name: 'Example Visitor', firstName: 'Example', lastName: 'Visitor',
  email: 'test@example.com', phone: '5550100' };

function setup(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  let sends = 0;
  const mail = { async send() { sends++; } };
  env.EMAIL = env.SEND_EMAIL = mail;
  env.RESEND_API_KEY = 'mock';
  env.LEAD_TO = 'test@example.com';
  env.DB = {
    prepare(sql) {
      let params = [];
      return {
        bind(...args) { params = args; return this; },
        async run() {
          const result = db.prepare(sql).run(...params);
          return { success: true, meta: { ...result, last_row_id: result.lastInsertRowid } };
        },
      };
    },
    async batch(statements) {
      for (const statement of statements) await statement.run();
    },
  };
  t.mock.method(globalThis, 'fetch', async url => {
    if (String(url).includes('siteverify')) return Response.json({ success: true, action: 'contact', hostname: 'ontariohearing.com' });
    sends++;
    return Response.json({ id: 'test' });
  });
  return { db, sends: () => sends };
}

function request(fields, json = false) {
  return new Request('https://example.com/api/contact', {
    method: 'POST',
    body: json ? JSON.stringify(fields) : new URLSearchParams(fields),
    headers: json ? { 'Content-Type': 'application/json' } : {},
  });
}

const gravity = { input_1: 'Example', input_3: 'Visitor', input_4: identity.email, input_5: identity.phone };
const splitName = { 'input_1.3': 'Example', 'input_1.6': 'Visitor' };
const contact = 'src/pages/api/contact.ts';
const worker = 'forms-worker/src/index.ts';
const cases = [
  ['americasbesthearing.com', contact, m => ({ ...splitName, input_3: identity.email, input_4: identity.phone, input_6: m })],
  ['audiologyandhearingcenters'],
  ['campbellhearingsolutions'],
  ['campbellhearingsolutions', contact, m => ({ ...gravity, input_10: m })],
  ['caryaudiology', contact, m => ({ ...splitName, input_3: identity.email, input_4: identity.phone, input_5: m })],
  ['caryaudiology', contact, m => ({ ...splitName, input_3: identity.phone, input_4: identity.email, input_8: m, input_11: '' })],
  ['caryaudiology', contact, m => ({ input_1: identity.name, input_7: identity.phone, input_8: identity.email, input_5: m })],
  ['floridamedicalhearingaids', contact, m => ({ ...gravity, input_7: m })],
  ['jc-audiology.com'],
  ['maicoaudio', contact, m => ({ ...gravity, input_7: m })],
  ['maicoaudio', contact, m => ({ ...identity, first_name: 'Test', insurance_company: m })],
  ['raleighhearingandtinnituscenter.com'],
  ['robertshearingclinic-emdash'],
  ['robertshearingclinic-emdash', contact, m => ({ ...gravity, input_10: m })],
  ['rosehearinghealthcarecenters.com'],
  ['wncaudiology.com'],
  ['gcm-homes/emdash'],
  ['duet-audiology', 'src/pages/api/schedule.ts'],
  ['new-leaf-hearing-care'],
  ['liberty-hearing'],
  ['liberty-hearing', worker],
  ['bidviewmarketing-staging', worker],
  ['thechicagomarketingagency', 'src/lib/leads.ts'],
];

for (const [i, [site, file = contact, fields]] of cases.entries()) {
  test(`${i + 1} ${site} ${file}`, async t => {
    const { db, sends } = setup(t);
    const mod = await import(`../sites/${site}/${file}`);
    const agency = site.startsWith('bidview') || !!mod.handleLead;
    if (mod.handleLead) db.exec(`
      CREATE TABLE revisions(id, collection, entry_id, data);
      CREATE TABLE ec_form_submissions(id, slug, status, title, form_type, first_name, last_name,
        email, phone, service, website, message, read_status, live_revision_id);`);
    const submit = async message => {
      const req = request(fields ? fields(message) : { ...identity, message,
        form_started: String(Date.now() - 8000), bv_fs: '8000', lhc_fs: '8000' },
        site.startsWith('duet') || site.startsWith('new-leaf'));
      if (mod.handleLead) return (await mod.handleLead(req, 'contact')).status === 'success';
      const response = file === worker ? await mod.default.fetch(req, env) : await mod.POST({ request: req, locals: {} });
      return response.ok || response.status === 303;
    };
    for (const spam of [pitch, audit]) {
      assert.ok(await submit(spam));
      assert.equal(sends(), 0);
    }
    const query = site.startsWith('new-leaf') ? "SELECT delivery_detail FROM form_submissions WHERE delivery_status='blocked'"
      : mod.handleLead ? "SELECT message FROM ec_form_submissions WHERE read_status='spam'"
      : file === worker || site === 'liberty-hearing' ? "SELECT extra FROM contact_submissions WHERE extra LIKE '[BLOCKED:%'"
      : 'SELECT reason FROM contact_quarantine';
    const rows = db.prepare(query).all();
    assert.equal(rows.length, 2);
    for (const kind of ['press-placement', 'marketing-audit']) assert.ok(JSON.stringify(rows).includes(kind));
    assert.ok(await submit(agency ? prospect : care));
    assert.ok(sends() > 0);
    assert.equal(db.prepare(query).all().length, 2);
  });
}

test('agency inquiries and single URLs pass, promotional offers do not', () => {
  for (const message of [
    prospect,
    'We offer hearing aids in Denver and need SEO services.',
    'We provide tax advice. How much do your marketing services cost?',
    'We offer hearing tests. I would like a free website audit.',
    'Can you do a website audit for $195?',
  ]) assert.equal(quarantineReason(message, true), null);
  assert.equal(quarantineReason('Could you put me in touch with the owner? We offer SEO services and backlinks.', true), 'search-marketing');
  assert.equal(quarantineReason('We provide a free website audit.', true), 'marketing-audit');
  assert.equal(quarantineReason('We offer hearing tests and are looking for SEO services.', true), null);
  assert.equal(quarantineReason('Our agency can improve your Google rankings.', true), 'search-marketing');
  assert.equal(quarantineReason('We offer SEO services and backlinks', true), 'search-marketing');
  assert.equal(quarantineReason('¿Puedo pedir una cita? https://example.org'), null);
});
