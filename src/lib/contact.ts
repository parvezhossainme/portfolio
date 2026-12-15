export type ContactSubmission = {
  name: string;
  email: string;
  message: string;
};

export type ContactParseResult =
  | { ok: true; data: ContactSubmission }
  | { ok: false; reason: "invalid" | "honeypot" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactSubmission(input: unknown): ContactParseResult {
  if (!input || typeof input !== "object") {
    return { ok: false, reason: "invalid" };
  }

  const record = input as Record<string, unknown>;

  // Honeypot field: accept silently but never store.
  if (typeof record._gotcha === "string" && record._gotcha.trim() !== "") {
    return { ok: false, reason: "honeypot" };
  }

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const message =
    typeof record.message === "string" ? record.message.trim() : "";

  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) {
    return { ok: false, reason: "invalid" };
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { ok: false, reason: "invalid" };
  }

  if (message.length < 10 || message.length > 5_000) {
    return { ok: false, reason: "invalid" };
  }

  return { ok: true, data: { name, email, message } };
}
