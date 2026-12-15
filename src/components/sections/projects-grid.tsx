'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { safeHttpUrl } from '@/lib/url';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
}

const PAGE_SIZE = 9;

export function ProjectsGrid() {
  const [projects, setProjects] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) throw new Error('The GitHub API is unavailable right now.');

        const data = (await response.json()) as GitHubRepo[];
        setProjects(
          Array.isArray(data)
            ? data.filter((project) => safeHttpUrl(project.html_url))
            : []
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((project) => {
      (project.topics ?? []).forEach((topic) => {
        counts.set(topic, (counts.get(topic) ?? 0) + 1);
      });
    });

    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 18)
      .map(([topic]) => topic);
  }, [projects]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const topics = project.topics ?? [];
      const matchesTopic = !selectedTopic || topics.includes(selectedTopic);
      if (!matchesTopic) return false;
      if (!query) return true;

      return [
        project.name,
        project.description ?? '',
        project.language ?? '',
        ...topics,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [projects, search, selectedTopic]);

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
            <Skeleton key={index} className="min-h-64" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center border border-border px-6 py-16 text-center">
        <AlertCircle className="size-6 text-muted-foreground" aria-hidden />
        <h2 className="mt-4 text-lg font-semibold">Unable to load repositories</h2>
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
              placeholder="Search repositories…"
              aria-label="Search repositories"
              className="pl-8"
            />
          </div>

          <p className="font-mono text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase">
            {filtered.length} {filtered.length === 1 ? 'repository' : 'repositories'}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter by topic">
          <button
            type="button"
            onClick={() => {
              setSelectedTopic(null);
              setCurrentPage(1);
            }}
            aria-pressed={selectedTopic === null}
            className={`border px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase transition-colors ${
              selectedTopic === null
                ? 'border-signal bg-signal text-signal-foreground'
                : 'border-border text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground'
            }`}
          >
            All
          </button>
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setSelectedTopic(topic);
                setCurrentPage(1);
              }}
              aria-pressed={selectedTopic === topic}
              className={`border px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase transition-colors ${
                selectedTopic === topic
                  ? 'border-signal bg-signal text-signal-foreground'
                  : 'border-border text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {(search || selectedTopic) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.58rem] tracking-[0.14em] text-muted-foreground uppercase">
              Active:
            </span>
            {search ? (
              <Badge variant="secondary">Search: {search}</Badge>
            ) : null}
            {selectedTopic ? (
              <Badge variant="secondary">Topic: {selectedTopic}</Badge>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedTopic(null);
                setCurrentPage(1);
              }}
              className="font-mono text-[0.58rem] tracking-[0.12em] text-muted-foreground uppercase underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {paginated.length === 0 ? (
        <div className="mt-8 border border-border px-6 py-16 text-center">
          <p className="text-sm text-muted-foreground">
            No repositories match this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedTopic(null);
              setCurrentPage(1);
            }}
            className="mt-4 font-mono text-[0.62rem] tracking-[0.14em] uppercase underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((project) => (
            <Card key={project.id} className="h-full p-6">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg leading-snug font-semibold tracking-tight">
                  <a
                    href={project.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="decoration-border underline-offset-4 transition-colors hover:underline"
                  >
                    {project.name}
                  </a>
                </h2>
                <span className="flex shrink-0 items-center gap-1 font-mono text-[0.62rem] text-muted-foreground">
                  <Star className="size-3" aria-hidden />
                  {project.stargazers_count}
                </span>
              </div>

              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description || 'No description provided.'}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.58rem] tracking-[0.1em] text-muted-foreground uppercase">
                {project.language ? (
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 bg-signal" aria-hidden />
                    {project.language}
                  </span>
                ) : null}
                <span className="flex items-center gap-1">
                  <GitFork className="size-3" aria-hidden />
                  {project.forks_count}
                </span>
                <span>Updated {formatDate(project.updated_at)}</span>
              </div>

              {(project.topics ?? []).length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(project.topics ?? []).slice(0, 3).map((topic) => (
                    <Badge key={topic} variant="outline" className="text-[0.55rem]">
                      {topic}
                    </Badge>
                  ))}
                </div>
              ) : null}

              <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <a
                    href={project.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="size-3" />
                    Code
                  </a>
                </Button>
                {project.homepage ? (
                  <Button asChild size="sm" className="flex-1">
                    <a
                      href={project.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="size-3" />
                      Live
                    </a>
                  </Button>
                ) : null}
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
  const date = new Date(dateString);
  const now = new Date();
  const days = Math.floor((now.getTime() - date.getTime()) / 86_400_000);

  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}
