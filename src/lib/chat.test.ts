import assert from 'node:assert/strict';
import test from 'node:test';

import { MAX_CHAT_MESSAGE_LENGTH, parseChatContent } from './chat.ts';

test('parseChatContent trims valid content', () => {
  assert.equal(parseChatContent({ content: '  hello  ' }), 'hello');
});

test('parseChatContent rejects missing, non-string, and empty content', () => {
  assert.equal(parseChatContent({}), null);
  assert.equal(parseChatContent({ content: 42 }), null);
  assert.equal(parseChatContent({ content: '   ' }), null);
  assert.equal(parseChatContent(null), null);
  assert.equal(parseChatContent('hello'), null);
});

test('parseChatContent enforces the maximum length', () => {
  const atLimit = 'a'.repeat(MAX_CHAT_MESSAGE_LENGTH);
  const overLimit = 'a'.repeat(MAX_CHAT_MESSAGE_LENGTH + 1);

  assert.equal(parseChatContent({ content: atLimit }), atLimit);
  assert.equal(parseChatContent({ content: overLimit }), null);
});
