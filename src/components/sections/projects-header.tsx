"use client";

import { Code2, Github, RefreshCw } from 'lucide-react';

import { PageHeader } from './page-header';

export function ProjectsHeader() {
  return (
    <PageHeader
      badge="Projects"
      icon={Code2}
      title="Project"
      accent="Archive"
      subtitle="A live archive of my public GitHub repositories, spanning computer vision, machine learning, data science, and full-stack web applications."
      meta={[
        { icon: Github, label: 'Fetched from the GitHub API' },
        { icon: RefreshCw, label: 'Cached for one hour' },
      ]}
    />
  );
}
