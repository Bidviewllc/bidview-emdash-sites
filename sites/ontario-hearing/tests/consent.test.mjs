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
