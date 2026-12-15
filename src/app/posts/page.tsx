import type { Metadata } from 'next';
import { Suspense } from 'react';

import { PostsGrid } from '@/components/sections/posts-grid';
import { PostsHeader } from '@/components/sections/posts-header';
import { buildMetadata, siteConfig } from '@/config/site.config';

export const metadata: Metadata = buildMetadata({
  title: `Writing | ${siteConfig.siteName}`,
  description:
    'Articles and notes on technology, software development, data science, and machine learning.',
  alternates: { canonical: `${siteConfig.links.website}/posts` },
});

export default function PostsPage() {
  return (
    <main className="container-editorial pt-20 pb-20 sm:pt-24 md:pb-28">
      <PostsHeader />
      <div className="mt-10">
        <Suspense fallback={<PostsLoading />}>
          <PostsGrid />
        </Suspense>
      </div>
    </main>
  );
}

function PostsLoading() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="min-h-56 animate-pulse border border-border" />
      ))}
    </div>
  );
}
