"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSession } from '@/lib/auth-client';
import { BetterAuthSignIn } from './better-auth-signin';

export type Message = {
  sender: 'user' | 'me';
  name: string;
  avatar: string;
  content: string;
  time: string;
};

function initials(name: string) {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || '?'
  );
}

export function ChatInterface() {
  const { data } = useSession();
  const userId = data?.user?.id ?? null;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  const [historyStatus, setHistoryStatus] = useState<'idle' | 'ready' | 'error'>('idle');
  const [sendError, setSendError] = useState('');

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    fetch('/api/chat')
      .then(async (response) => {
        if (!response.ok) throw new Error('Unable to load conversation');
        return response.json();
      })
      .then((data) => {
        if (cancelled) return;
        setMessages(Array.isArray(data.messages) ? data.messages : []);
        setLoadedFor(userId);
        setHistoryStatus('ready');
      })
      .catch(() => {
        if (cancelled) return;
        setMessages([]);
        setLoadedFor(userId);
        setHistoryStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const historyLoading =
    historyStatus === 'idle' || (userId !== null && loadedFor !== userId);
  const historyError = historyStatus === 'error' && loadedFor === userId;

  const handleSend = async () => {
    const content = input.trim();
    if (!content || !userId || loading) return;

    setLoading(true);
    setSendError('');

    const optimisticMessage: Message = {
      sender: 'user',
      name: 'You',
      avatar: '',
      content,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (response.ok) {
        const data = (await response.json()) as { message?: Message };
        setMessages((previous) => [...previous, data.message ?? optimisticMessage]);
        setInput('');
      } else {
        setSendError('Message could not be sent. Please sign in again and retry.');
      }
    } catch {
      setSendError('Message could not be sent. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border border-border bg-surface">
        <div className="flex items-center gap-2 border-b border-border px-5 py-4">
          <MessageCircle className="size-4 text-signal" aria-hidden />
          <h2 className="font-mono text-[0.65rem] tracking-[0.18em] uppercase">
            Conversation
          </h2>
        </div>

        <div className="p-5">
          {!userId ? <BetterAuthSignIn /> : null}

          {userId ? (
            <div className="space-y-4">
              {historyLoading ? (
                <p className="font-mono text-[0.62rem] tracking-[0.12em] text-muted-foreground uppercase">
                  Loading conversation…
                </p>
              ) : historyError ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  Unable to load this conversation. Please sign in again.
                </p>
              ) : messages.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No messages yet. Say hello.
                </p>
              ) : (
                messages.map((message, index) => {
                  const isMe = message.sender === 'me';

                  return (
                    <div
                      key={`${message.time}-${index}`}
                      className={isMe ? 'flex justify-end' : 'flex justify-start'}
                    >
                      <div className="flex max-w-[85%] items-start gap-2 sm:max-w-[75%]">
                        {!isMe ? (
                          <span
                            aria-hidden
                            className="mt-1 flex size-7 shrink-0 items-center justify-center border border-border font-mono text-[0.55rem]"
                          >
                            {initials(message.name)}
                          </span>
                        ) : null}

                        <div
                          className={
                            isMe
                              ? 'bg-signal px-4 py-3 text-signal-foreground'
                              : 'border border-border bg-muted px-4 py-3 text-soft'
                          }
                        >
                          <div className="mb-1 flex items-center gap-2 font-mono text-[0.55rem] tracking-[0.1em] uppercase opacity-70">
                            <span>{isMe ? 'You' : message.name}</span>
                            <span>{message.time}</span>
                          </div>
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}

              <div className="flex gap-2 border-t border-border pt-4">
                <Input
                  type="text"
                  className="flex-1"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault();
                      void handleSend();
                    }
                  }}
                  placeholder="Type your message…"
                  aria-label="Message"
                  disabled={loading}
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => void handleSend()}
                  disabled={loading || input.trim().length === 0}
                >
                  {loading ? 'Sending…' : 'Send'}
                </Button>
              </div>

              {sendError ? (
                <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                  {sendError}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className="border border-border bg-surface p-6">
        <h2 className="font-display text-base font-bold tracking-tight uppercase">
          Prefer email instead?
        </h2>
        <p className="mt-1 text-sm text-dim">
          Reach me directly for formal inquiries, roles, or collaborations.
        </p>
        <Button asChild variant="outline" size="sm" className="mt-4">
          <Link href="mailto:parvezhossainme@gmail.com">Send Email</Link>
        </Button>
      </div>
    </div>
  );
}
