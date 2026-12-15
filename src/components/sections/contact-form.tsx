"use client";

import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const ENDPOINT = '/api/contact';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>('idle');
  const [message, setMessage] = React.useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    setMessage('');

    try {
      const data = new FormData(form);
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: String(data.get('name') ?? ''),
          email: String(data.get('email') ?? ''),
          message: String(data.get('message') ?? ''),
          _gotcha: String(data.get('_gotcha') ?? ''),
        }),
      });

      if (response.ok) {
        form.reset();
        setStatus('success');
        setMessage('Message sent. Thanks — I will reply within 1–3 days.');
      } else if (response.status === 400) {
        setStatus('error');
        setMessage('Please check your name, email, and message, then try again.');
      } else if (response.status === 403) {
        setStatus('error');
        setMessage('The request was blocked. Please email me directly instead.');
      } else if (response.status === 429) {
        setStatus('error');
        setMessage('Too many messages. Please try again later or email me directly.');
      } else if (response.status >= 500) {
        setStatus('error');
        setMessage('The message could not be saved. Please email me directly instead.');
      } else {
        setStatus('error');
        setMessage('Something went wrong. Please email me directly instead.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please email me directly instead.');
    }
  }

  const sending = status === 'sending';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={100}
            required
            disabled={sending}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
            required
            disabled={sending}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Tell me about the project, role, or idea."
          maxLength={5000}
          required
          disabled={sending}
        />
      </div>

      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="glitch" disabled={sending}>
          <span aria-hidden>[</span>
          {sending ? 'Sending…' : 'Send message'}
          <span aria-hidden>]</span>
        </Button>
        <p className="font-mono text-[0.6rem] tracking-[0.12em] text-dim uppercase">
          Usually replies within 1–3 days
        </p>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={
          message
            ? status === 'error'
              ? 'min-h-5 border-l-2 border-signal pl-3 text-sm text-signal'
              : 'min-h-5 border-l-2 border-amber pl-3 text-sm text-soft'
            : 'min-h-5 text-sm text-dim'
        }
      >
        {message}
      </p>
    </form>
  );
}
