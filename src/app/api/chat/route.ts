import { NextRequest, NextResponse } from 'next/server';

import { auth } from '@/lib/auth';
import { parseChatContent } from '@/lib/chat';

// Demo store. It is intentionally in-memory and is never treated as durable.
type StoredMessage = {
  sender: 'user' | 'me';
  name: string;
  avatar: string;
  content: string;
  time: string;
};

const conversations = new Map<string, StoredMessage[]>();
const messageTimes = new Map<string, number[]>();

const MAX_MESSAGES = 200;
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

export const dynamic = 'force-dynamic';

function noStoreHeaders() {
  return { 'Cache-Control': 'no-store, max-age=0' };
}

function json(body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: { ...noStoreHeaders(), ...(init?.headers ?? {}) },
  });
}

async function getSession(req: NextRequest) {
  try {
    return await auth.api.getSession({ headers: req.headers });
  } catch (error) {
    console.error('Chat session lookup failed:', error);
    return null;
  }
}

function isRateLimited(userId: string) {
  const now = Date.now();
  const recent = (messageTimes.get(userId) ?? []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT) {
    messageTimes.set(userId, recent);
    return true;
  }

  recent.push(now);
  messageTimes.set(userId, recent);
  return false;
}

export async function GET(req: NextRequest) {
  const session = await getSession(req);

  if (!session) {
    return json({ error: 'Unauthorized' }, { status: 401 });
  }

  return json({ messages: conversations.get(session.user.id) ?? [] });
}

export async function POST(req: NextRequest) {
  const session = await getSession(req);

  if (!session) {
    return json({ error: 'Unauthorized' }, { status: 401 });
  }

  const origin = req.headers.get('origin');
  if (origin && origin !== req.nextUrl.origin) {
    return json({ error: 'Forbidden' }, { status: 403 });
  }

  const contentLength = Number(req.headers.get('content-length') ?? 0);
  if (contentLength > 10_000) {
    return json({ error: 'Payload too large' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const content = parseChatContent(body);

  if (!content) {
    return json({ error: 'Invalid message' }, { status: 400 });
  }

  if (isRateLimited(session.user.id)) {
    return json({ error: 'Too many messages' }, { status: 429 });
  }

  const messages = conversations.get(session.user.id) ?? [];
  if (messages.length >= MAX_MESSAGES) {
    return json({ error: 'Conversation limit reached' }, { status: 429 });
  }

  const message: StoredMessage = {
    sender: 'user',
    name: session.user.name || 'You',
    avatar: '',
    content,
    time: new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };

  messages.push(message);
  conversations.set(session.user.id, messages);

  return json({ success: true, message });
}
