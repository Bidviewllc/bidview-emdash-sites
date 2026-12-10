import assert from 'node:assert/strict';
import test from 'node:test';
import { getCanonicalRedirect } from '../src/lib/canonicalRedirect.ts';

test('redirects http apex and www variants to canonical https://duethearing.com', () => {
  const cases = [
    ['http://duethearing.com/tinnitus/?ref=1', 'GET', 301, 'https://duethearing.com/tinnitus/?ref=1'],
    ['http://www.duethearing.com/', 'GET', 301, 'https://duethearing.com/'],
    ['https://www.duethearing.com/ear-to-brain-evaluation/', 'HEAD', 301, 'https://duethearing.com/ear-to-brain-evaluation/'],
    ['https://www.duethearing.com/api/schedule/', 'POST', 308, 'https://duethearing.com/api/schedule/'],
  ];
  for (const [url, method, expectedStatus, expectedLocation] of cases) {
    const res = getCanonicalRedirect(new Request(url, { method }));
    assert.ok(res, `expected redirect for ${method} ${url}`);
    assert.equal(res.status, expectedStatus);
    assert.equal(res.headers.get('Location'), expectedLocation);
  }
});

test('leaves canonical https apex and preview/local hosts untouched', () => {
  const passthrough = [
    'https://duethearing.com/',
    'https://duethearing.com/reviews/',
    'https://duet-audiology.cameron-239.workers.dev/',
    'http://localhost:4321/',
    'http://127.0.0.1:8787/',
  ];
  for (const url of passthrough) {
    const res = getCanonicalRedirect(new Request(url));
    assert.equal(res, null, `expected no redirect for ${url}`);
  }
});
