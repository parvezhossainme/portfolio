import assert from 'node:assert/strict';
import test from 'node:test';

import { safeHttpUrl } from './url.ts';

test('safeHttpUrl accepts http and https URLs', () => {
  assert.equal(safeHttpUrl('https://example.com/a'), 'https://example.com/a');
  assert.equal(safeHttpUrl('http://example.com'), 'http://example.com/');
});

test('safeHttpUrl rejects non-http schemes', () => {
  assert.equal(safeHttpUrl('javascript:alert(1)'), undefined);
  assert.equal(safeHttpUrl('data:text/html,<script>alert(1)</script>'), undefined);
  assert.equal(safeHttpUrl('file:///etc/passwd'), undefined);
  assert.equal(safeHttpUrl('/relative'), undefined);
});

test('safeHttpUrl rejects non-strings and malformed URLs', () => {
  assert.equal(safeHttpUrl(undefined), undefined);
  assert.equal(safeHttpUrl(null), undefined);
  assert.equal(safeHttpUrl(42), undefined);
  assert.equal(safeHttpUrl('not a url'), undefined);
});
