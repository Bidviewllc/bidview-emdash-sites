import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
const read = path => readFileSync(new URL('../src/' + path, import.meta.url), 'utf8');
const code = read('components/ConsentHead.astro').match(/<script is:inline>([\s\S]*?)<\/script>/)[1];
test('no unmanaged GTM loader or fallback in layout', () => {
  const base = read('layouts/Base.astro');
  assert.match(base, /<head>[\s\S]*<ConsentHead \/>[\s\S]*<\/head>/);
  assert.doesNotMatch(base, /googletagmanager/);
});
for (const [state, gpc, expected] of [[null,false,0],['accept',true,0],['reject',false,0],['accept',false,1]]) {
  test('analytics preference ' + state + ' / GPC ' + gpc, () => {
    const scripts = [];
    const window = {addEventListener() {}};
    runInNewContext(code, {window, navigator: {globalPrivacyControl:gpc}, localStorage: {getItem:()=>state,setItem(){}},
      document:{cookie:'',addEventListener(){},createElement:()=>({}),head:{appendChild:s=>scripts.push(s.src)}}});
    const defaults = window.dataLayer[0][2];
    for (const k of ['ad_storage','analytics_storage','ad_user_data','ad_personalization']) assert.equal(defaults[k],'denied');
    assert.equal(defaults.wait_for_update,500);
    assert.deepEqual(Array.from(window.dataLayer[1]),['set','ads_data_redaction',true]);
    assert.equal(scripts.length,expected);
    if(expected) assert.match(scripts[0],/gtm.js\?id=GTM-NBFNNCDS$/);
  });
}
test('reaccept refreshes measurement once without a GTM reload or duplicate pageview', () => {
  let choice = 'accept';
  const handlers = {};
  const window = {addEventListener(name,fn){ handlers[name] = fn; }};
  let scripts = 0;
  const settings = {addEventListener() {}};
  const banner = {querySelectorAll:()=>[]};
  runInNewContext(code, {window, location:{hostname:'ontariohearing.com'},navigator:{},
    localStorage:{getItem:()=>choice},
    document:{cookie:'', addEventListener(name,fn){handlers[name]=fn;},
      getElementById:id=>id==='cookie-settings'?settings:banner,
      createElement:()=>({}),head:{appendChild(){scripts++;}}}});
  handlers.DOMContentLoaded();
  for (choice of ['reject','accept','accept']) handlers.storage({key:'ontarioAnalytics'});
  handlers.pageshow({persisted:true});
  assert.equal(scripts,1);
  const events=window.dataLayer.filter(x=>x[0]==='event');
  assert.equal(events.length,1);
  assert.equal(events[0][1],'analytics_consent_restored');
  assert.equal(events[0][2].send_to,'G-HJ0Q9GC12X');
  assert.equal(events[0][2].non_interaction,true);
});
