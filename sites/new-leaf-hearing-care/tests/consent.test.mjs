import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync('src/components/ConsentHead.astro','utf8').split('<script is:inline>')[1].split('</script>')[0];
for (const [saved,gpc,expected] of [[null,false,0],['reject',false,0],['accept',true,0],['accept',false,1]]) {
  test('analytics on load with choice ' + saved + ' and GPC ' + gpc, () => {
    const scripts = [];
    const window = {addEventListener(){}};
    const document = {cookie:'_ga=test',addEventListener(){},createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}};
    const localStorage = {getItem:()=>saved,setItem(){}};
    runInNewContext(source,{navigator:{globalPrivacyControl:gpc},location:{hostname:'newleafhearing.com'},window,document,localStorage});
    assert.equal(scripts.length,expected);
    const [defaults,redaction] = window.dataLayer;
    assert.equal(defaults[1],'default');
    for (const key of ['analytics_storage','ad_storage','ad_user_data','ad_personalization']) assert.equal(defaults[2][key],'denied');
    assert.equal(defaults[2].wait_for_update,500);
    assert.deepEqual(Array.from(redaction),['set','ads_data_redaction',true]);
    if (!expected) assert.match(document.cookie,/Max-Age=0/);
  });
}
