import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';

import { AdminSignOutButton } from '@/components/admin/admin-sign-out-button';
import { ConfirmSubmitButton } from '@/components/admin/confirm-submit-button';
import { BetterAuthSignIn } from '@/components/sections/better-auth-signin';
import { auth } from '@/lib/auth';
import { isOwnerUserId } from '@/lib/admin';
import { prisma } from '@/lib/prisma';
import { siteConfig } from '@/config/site.config';

export const metadata: Metadata = {
  title: `Owner area | ${siteConfig.siteName}`,
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

type AdminUser = {
  username?: string | null;
  email?: string | null;
  name?: string | null;
};

async function getSessionSafe() {
  try {
    return await auth.api.getSession({ headers: await headers() });
  } catch (error) {
    console.error('Admin session lookup failed:', error);
    return null;
  }
}

async function requireOwner() {
  const session = await getSessionSafe();
  if (!session || !(await isOwnerUserId(session.user.id))) {
    throw new Error('Unauthorized');
  }
  return session;
}

async function setMessageRead(formData: FormData) {
  'use server';

  await requireOwner();

  const id = String(formData.get('id') ?? '');
  const read = formData.get('read') === 'true';
  if (!id) return;

  await prisma.contactMessage.update({
    where: { id },
    data: { read, readAt: read ? new Date() : null },
  });
  revalidatePath('/admin');
}

async function deleteMessage(formData: FormData) {
  'use server';

  await requireOwner();

  const id = String(formData.get('id') ?? '');
  if (!id) return;

  await prisma.contactMessage.deleteMany({ where: { id } });
  revalidatePath('/admin');
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Dhaka',
  }).format(value);
}

function CardFrame({ children }: { children: ReactNode }) {
  return (
    <div className="container-editorial flex min-h-[75vh] items-center justify-center py-16 md:py-24">
      <div className="w-full max-w-md border border-border bg-surface p-6 sm:p-8">
        {children}
      </div>
    </div>
  );
}

function AdminLogin() {
  return (
    <CardFrame>
      <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">
        {'// OWNER ACCESS'}
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold text-foreground uppercase">
        Sign in.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-dim">
        Private message inbox. Sign in with the owner GitHub account to
        continue.
      </p>
      <div className="mt-3 border-y border-border py-1">
        <BetterAuthSignIn callbackURL="/admin" />
      </div>
      <Link
        href="/"
        className="mt-4 inline-flex font-mono text-[0.62rem] tracking-[0.14em] text-dim uppercase transition-colors hover:text-signal"
      >
        ← Back to site
      </Link>
    </CardFrame>
  );
}

function AdminDenied({ email }: { email?: string | null }) {
  return (
    <CardFrame>
      <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">
        {'// ACCESS DENIED'}
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold text-foreground uppercase">
        Not the owner.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-dim">
        {email
          ? `Signed in as ${email}. This account is not allowed to view the inbox.`
          : 'This account is not allowed to view the inbox.'}
      </p>
      <div className="mt-5">
        <AdminSignOutButton />
      </div>
    </CardFrame>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const session = await getSessionSafe();

  if (!session) return <AdminLogin />;

  const user = session.user as AdminUser;

  if (!(await isOwnerUserId(session.user.id))) {
    return <AdminDenied email={user.email} />;
  }

  const params = await searchParams;
  const unreadOnly = params.filter === 'unread';

  const [total, unread, messages] = await Promise.all([
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.contactMessage.findMany({
      where: unreadOnly ? { read: false } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 200,
    }),
  ]);

  const filterClass = (active: boolean) =>
    `inline-flex h-9 items-center border px-3 font-mono text-[0.62rem] tracking-[0.14em] uppercase transition-colors ${
      active
        ? 'border-signal bg-signal text-signal-foreground'
        : 'border-border text-foreground hover:border-signal hover:text-signal'
    }`;

  return (
    <div className="container-editorial py-14 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">
          {'// OWNER AREA'}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="font-mono text-[0.62rem] tracking-[0.14em] text-dim uppercase transition-colors hover:text-signal"
          >
            Back to site
          </Link>
          <AdminSignOutButton />
        </div>
      </div>

      <h1 className="terminal-title mt-8 text-foreground">Inbox.</h1>
      <p className="mt-4 max-w-2xl font-mono text-sm leading-relaxed text-dim">
        Messages sent through the contact form. Only the owner account can read
        them.
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        <Link href="/admin" className={filterClass(!unreadOnly)}>
          All {total}
        </Link>
        <Link href="/admin?filter=unread" className={filterClass(unreadOnly)}>
          Unread {unread}
        </Link>
      </div>

      {messages.length === 0 ? (
        <div className="mt-8 border border-border bg-surface p-6">
          <p className="font-mono text-sm text-dim">
            {unreadOnly ? 'No unread messages.' : 'No messages yet.'}
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-3">
          {messages.map((message) => (
            <article
              key={message.id}
              className="border border-border bg-surface p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg leading-tight font-bold text-foreground uppercase">
                    {message.name}
                  </h2>
                  <a
                    href={`mailto:${message.email}`}
                    className="font-mono text-[0.7rem] text-signal hover:underline"
                  >
                    {message.email}
                  </a>
                </div>
                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <p className="font-mono text-[0.58rem] tracking-[0.1em] text-dim uppercase">
                    {formatDate(message.createdAt)}
                  </p>
                  <span
                    className={
                      message.read
                        ? 'border border-border px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.14em] text-dim uppercase'
                        : 'border border-signal px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.14em] text-signal uppercase'
                    }
                  >
                    {message.read ? 'Read' : 'New'}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed break-words whitespace-pre-wrap text-soft">
                {message.message}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-3">
                <form action={setMessageRead}>
                  <input
                    type="hidden"
                    name="id"
                    defaultValue={message.id}
                  />
                  <input
                    type="hidden"
                    name="read"
                    defaultValue={message.read ? 'false' : 'true'}
                  />
                  <button
                    type="submit"
                    className="font-mono text-[0.6rem] tracking-[0.12em] text-dim uppercase transition-colors hover:text-signal"
                  >
                    {message.read ? 'Mark unread' : 'Mark read'}
                  </button>
                </form>

                <form action={deleteMessage}>
                  <input
                    type="hidden"
                    name="id"
                    defaultValue={message.id}
                  />
                  <ConfirmSubmitButton
                    message="Delete this message? This cannot be undone."
                    className="font-mono text-[0.6rem] tracking-[0.12em] text-dim uppercase transition-colors hover:text-signal"
                  >
                    Delete
                  </ConfirmSubmitButton>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-12 border-t border-border pt-6">
        <p className="font-mono text-[0.6rem] tracking-[0.2em] text-signal uppercase">
          {'// PORTFOLIO'}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {[
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
            { label: 'Writing', href: '/posts' },
            { label: 'Resume', href: '/resume' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-[0.62rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:text-signal"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-dim">
          Site content is managed in the project configuration files. Contact
          messages are stored in the database.
        </p>
      </div>
    </div>
  );
}
