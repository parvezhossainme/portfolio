import type { Metadata } from 'next';
import { Suspense } from 'react';

import { ChatHeader } from '@/components/sections/chat-header';
import { ChatInterface } from '@/components/sections/chat-interface';
import { Skeleton } from '@/components/ui/skeleton';
import { buildMetadata, siteConfig } from '@/config/site.config';

export const metadata: Metadata = buildMetadata({
  title: `Chat | ${siteConfig.siteName}`,
  description:
    'Sign in with GitHub to start a private conversation with MD Parvez Hossain.',
  alternates: { canonical: `${siteConfig.links.website}/chat` },
});

export default function ChatPage() {
  return (
    <main className="container-editorial pt-20 pb-20 sm:pt-24 md:pb-28">
      <ChatHeader />
      <div className="mt-10 max-w-3xl">
        <Suspense fallback={<ChatSkeleton />}>
          <ChatInterface />
        </Suspense>
      </div>
    </main>
  );
}

function ChatSkeleton() {
  return (
    <div className="border border-border p-6">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="mt-6 h-24 w-full" />
      <Skeleton className="mt-4 h-11 w-full" />
    </div>
  );
}
