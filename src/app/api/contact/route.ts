import { NextRequest, NextResponse } from "next/server";

import { parseContactSubmission } from "@/lib/contact";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 10 * 60_000;
const attempts = new Map<string, number[]>();

function json(body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      ...(init?.headers ?? {}),
    },
  });
}

function clientKey(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  ).slice(0, 64);
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT) {
    attempts.set(key, recent);
    return true;
  }

  recent.push(now);
  attempts.set(key, recent);
  return false;
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");

  // Compare hosts rather than full origins so custom domains and proxies
  // do not turn legitimate same-site submissions into 403s.
  if (origin) {
    const forwardedHost =
      req.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
      req.headers.get("host");

    try {
      if (forwardedHost && new URL(origin).host !== forwardedHost) {
        return json({ error: "Forbidden" }, { status: 403 });
      }
    } catch {
      return json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > 10_000) {
    return json({ error: "Payload too large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = parseContactSubmission(body);

  if (!parsed.ok) {
    // Silently accept honeypot hits so bots do not learn the trap.
    if (parsed.reason === "honeypot") {
      return json({ success: true });
    }
    return json({ error: "Invalid submission" }, { status: 400 });
  }

  if (isRateLimited(clientKey(req))) {
    return json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    await prisma.contactMessage.create({ data: parsed.data });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return json({ error: "Unable to store message" }, { status: 500 });
  }

  return json({ success: true });
}
