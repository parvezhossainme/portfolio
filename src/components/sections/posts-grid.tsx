'use client';

import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowUpRight, BookOpen, Clock, RefreshCw, Rss } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { siteConfig } from '@/config/site.config';
import { safeHttpUrl } from '@/lib/url';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface Post {
  id: string;
  title: string;
  brief: string;
  slug: string;
  url: string;
  publishedAt: string;
  readTimeInMinutes?: number;
  coverImage?: string;
  tags: { name: string }[];
  source: 'hashnode' | 'medium';
}

const PAGE_SIZE = 9;

export function PostsGrid() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function loadPosts() {
      try {
        const response = await fetch('/api/posts');
        if (!response.ok) throw new Error('The writing feed is unavailable right now.');

        const data = (await response.json()) as Post[];
        setPosts(
          Array.isArray(data) ? data.filter((post) => safeHttpUrl(post.url)) : []
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((post) => {
      post.tags.forEach((tag) => {
        counts.set(tag.name, (counts.get(tag.name) ?? 0) + 1);
      });
    });

    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 16)
      .map(([tag]) => tag);
  }, [posts]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesTag =
        !selectedTag || post.tags.some((tag) => tag.name === selectedTag);
      if (!matchesTag) return false;
      if (!query) return true;

      return [post.title, post.brief, ...post.tags.map((tag) => tag.name)]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [posts, search, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  if (loading) {
    return (
      <div>
        <div className="border-b border-border pb-6">
          <Skeleton className="h-11 w-full max-w-sm" />
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-7 w-20" />
            ))}
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="min-h-56" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center border border-border px-6 py-16 text-center">
        <AlertCircle className="size-6 text-muted-foreground" aria-hidden />
        <h2 className="mt-4 text-lg font-semibold">Unable to load writing</h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{error}</p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => window.location.reload()}
        >
          <RefreshCw className="size-3.5" />
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="border-b border-border pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="relative w-full max-w-sm">
            <span
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono text-sm text-muted-foreground"
            >
              &gt;
            </span>
            <Input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search writing…"
              aria-label="Search writing"
              className="pl-8"
            />
          </div>

          <p className="font-mono text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase">
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
          </p>
        </div>

        {tags.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter by tag">
            <button
              type="button"
              onClick={() => {
                setSelectedTag(null);
                setCurrentPage(1);
              }}
              aria-pressed={selectedTag === null}
              className={`border px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase transition-colors ${
                selectedTag === null
                  ? 'border-signal bg-signal text-signal-foreground'
                  : 'border-border text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground'
              }`}
            >
              All
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTag(tag);
                  setCurrentPage(1);
                }}
                aria-pressed={selectedTag === tag}
                className={`border px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase transition-colors ${
                  selectedTag === tag
                    ? 'border-signal bg-signal text-signal-foreground'
                    : 'border-border text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        ) : null}

        {(search || selectedTag) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.58rem] tracking-[0.14em] text-muted-foreground uppercase">
              Active:
            </span>
            {search ? <Badge variant="secondary">Search: {search}</Badge> : null}
            {selectedTag ? <Badge variant="secondary">Tag: {selectedTag}</Badge> : null}
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedTag(null);
                setCurrentPage(1);
              }}
              className="font-mono text-[0.58rem] tracking-[0.12em] text-muted-foreground uppercase underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 border border-border px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">
            {posts.length === 0
              ? 'No articles are available right now.'
              : 'No articles match this filter.'}
          </p>
          {posts.length > 0 ? (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedTag(null);
                setCurrentPage(1);
              }}
              className="mt-4 font-mono text-[0.62rem] tracking-[0.14em] uppercase underline underline-offset-4"
            >
              Clear filters
            </button>
          ) : (
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-mono text-[0.62rem] tracking-[0.14em] uppercase underline underline-offset-4 transition-opacity hover:opacity-60"
            >
              Explore the project archive ↗
            </a>
          )}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <Card key={post.id} className="h-full p-6">
              <div className="flex items-center justify-between gap-3">
                <Badge variant="outline" className="gap-1.5">
                  {post.source === 'hashnode' ? (
                    <>
                      <BookOpen className="size-3" aria-hidden />
                      Hashnode
                    </>
                  ) : (
                    <>
                      <Rss className="size-3" aria-hidden />
                      Medium
                    </>
                  )}
                </Badge>
                <span className="font-mono text-[0.58rem] tracking-[0.1em] text-muted-foreground uppercase">
                  {formatDate(post.publishedAt)}
                </span>
              </div>

              <h2 className="mt-5 text-lg leading-snug font-semibold tracking-tight">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="decoration-border underline-offset-4 transition-colors hover:underline"
                >
                  {post.title}
                </a>
              </h2>

              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.brief}
              </p>

              {post.tags.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag.name} variant="outline" className="text-[0.55rem]">
                      {tag.name}
                    </Badge>
                  ))}
                </div>
              ) : null}

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="flex items-center gap-1.5 font-mono text-[0.58rem] tracking-[0.1em] text-muted-foreground uppercase">
                  <Clock className="size-3" aria-hidden />
                  {post.readTimeInMinutes ?? 1} min read
                </span>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  Read
                  <ArrowUpRight className="size-3" aria-hidden />
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}

      {totalPages > 1 ? (
        <Pagination className="mt-10">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  if (safePage > 1) setCurrentPage(safePage - 1);
                }}
                className={safePage === 1 ? 'pointer-events-none opacity-40' : ''}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }).map((_, index) => (
              <PaginationItem key={index}>
                <PaginationLink
                  href="#"
                  isActive={safePage === index + 1}
                  onClick={(event) => {
                    event.preventDefault();
                    setCurrentPage(index + 1);
                  }}
                >
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  if (safePage < totalPages) setCurrentPage(safePage + 1);
                }}
                className={
                  safePage === totalPages ? 'pointer-events-none opacity-40' : ''
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      ) : null}
    </div>
  );
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
