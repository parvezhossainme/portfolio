"use client";

import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const ENDPOINT = 'https://formspree.io/f/myzynpbr';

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
      const response = await fetch(form.action || ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        form.reset();
        setStatus('success');
        setMessage('Message sent. Thanks — I will reply within 1–3 days.');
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
    <form
      action={ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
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
          required
          disabled={sending}
        />
      </div>

      <input
        type="hidden"
        name="_subject"
        value="New message from parvezhossainme.com"
      />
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
