import assert from "node:assert/strict";
import { test } from "node:test";

import { parseContactSubmission } from "./contact.ts";

test("accepts a valid contact submission", () => {
  const result = parseContactSubmission({
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "I would like to discuss a project with you.",
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, "Ada Lovelace");
    assert.equal(result.data.email, "ada@example.com");
  }
});

test("rejects malformed emails", () => {
  const result = parseContactSubmission({
    name: "Ada Lovelace",
    email: "not-an-email",
    message: "I would like to discuss a project with you.",
  });

  assert.equal(result.ok, false);
});

test("accepts short messages", () => {
  const result = parseContactSubmission({
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "Hi",
  });

  assert.equal(result.ok, true);
});

test("rejects empty messages", () => {
  const result = parseContactSubmission({
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "   ",
  });

  assert.equal(result.ok, false);
});

test("rejects names containing line breaks", () => {
  const result = parseContactSubmission({
    name: "Ada\nLovelace",
    email: "ada@example.com",
    message: "I would like to discuss a project with you.",
  });

  assert.equal(result.ok, false);
});

test("flags the honeypot without storing", () => {
  const result = parseContactSubmission({
    name: "Bot",
    email: "bot@example.com",
    message: "This is a bot submission that should not be stored.",
    _gotcha: "http://spam.example",
  });

  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.reason, "honeypot");
});
