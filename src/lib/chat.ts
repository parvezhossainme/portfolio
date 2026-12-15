export const MAX_CHAT_MESSAGE_LENGTH = 2_000;

/** Extract and bound a chat message; returns null for invalid input. */
export function parseChatContent(body: unknown): string | null {
  if (typeof body !== 'object' || body === null || !('content' in body)) {
    return null;
  }

  const value = (body as { content?: unknown }).content;
  if (typeof value !== 'string') return null;

  const content = value.trim();
  if (content.length === 0 || content.length > MAX_CHAT_MESSAGE_LENGTH) {
    return null;
  }

  return content;
}
