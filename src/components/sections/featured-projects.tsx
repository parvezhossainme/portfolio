"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Github, Star } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { SectionHeading } from './section-heading';

interface Repo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  topics: string[];
}

export function FeaturedProjects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Repo[]) => setRepos(Array.isArray(data) ? data.slice(0, 3) : []))
      .catch(() => setRepos([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        index="04"
        label="selected_work"
        title="Featured"
        accent="Projects"
        description="A few things I've built recently. The full archive lives on the projects page."
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      ) : repos.length === 0 ? (
        <div className="cyber-chamfer cyber-edge [--chamfer-edge:var(--border)] bg-card p-8 font-mono text-sm text-muted-foreground">
          <span className="text-primary">&gt;</span> No public repositories available right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {repos.map((repo, index) => (
            <motion.article
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group cyber-chamfer cyber-edge [--chamfer-edge:var(--border)] flex flex-col overflow-hidden bg-card transition-all duration-300 hover:-translate-y-1 hover:[--chamfer-edge:var(--neon)] hover:cyber-glow-sm"
            >
              <div className="relative h-36 w-full overflow-hidden">
                <Image
                  src={`https://opengraph.githubassets.com/1/${repo.full_name}`}
                  alt={repo.name}
                  width={400}
                  height={144}
                  className="h-full w-full object-cover"
                  unoptimized
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-bold tracking-wide uppercase transition-colors group-hover:text-primary">
                    {repo.name}
                  </h3>
                  <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground">
                    <Star className="size-3" />
                    {repo.stargazers_count}
                  </span>
                </div>

                <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {repo.description || 'No description available'}
                </p>

                {repo.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <Badge key={topic} variant="secondary">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="mt-1 flex items-center gap-3">
                  <Button asChild size="sm" variant="outline" className="flex-1">
                    <Link href={repo.html_url} target="_blank" rel="noopener noreferrer">
                      <Github className="size-3" />
                      Code
                    </Link>
                  </Button>
                  {repo.homepage && (
                    <Button asChild size="sm" className="flex-1">
                      <Link href={repo.homepage} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="size-3" />
                        Live
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/projects">
            View all projects
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
