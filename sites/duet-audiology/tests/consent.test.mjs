import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const code = read('src/components/ConsentHead.astro').split('<script is:inline>')[1].split('</script>')[0];
for (const [choice, gpc, enabled] of [[null,false,false],['reject',false,false],['accept',false,true],['accept',true,false]]) {
  test('analytics consent ' + choice + ' with GPC ' + gpc, () => {
    const scripts = [];
    const ctx = {
      window: { addEventListener() {} },
      navigator: { globalPrivacyControl: gpc },
      localStorage: { getItem: () => choice, setItem() {} },
      document: { addEventListener() {}, cookie: '', createElement: () => ({}), head: { appendChild: s => scripts.push(s.src) } }
    };
    vm.runInNewContext(code, ctx);
    const layer = ctx.window.dataLayer;
    assert.deepEqual({...layer[0][2]}, {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', wait_for_update:500});
    assert.deepEqual([...layer[1]], ['set','ads_data_redaction',true]);
    assert.deepEqual(scripts, enabled ? ['https://www.googletagmanager.com/gtag/js?id=G-DDEH9GX4KY'] : []);
    vm.runInNewContext(read('public/lead-tracking.js'), ctx);
    const before = layer.length;
    ctx.window.bvGtag('event','newsletter_subscribe');
    assert.equal(layer.length, before + Number(enabled));
  });
}
