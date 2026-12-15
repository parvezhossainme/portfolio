"use client";

import { User } from 'lucide-react';

import { PageHeader } from './page-header';

export function AboutHeader() {
  return (
    <PageHeader
      badge="About"
      icon={User}
      title="MD Parvez"
      accent="Hossain"
      subtitle="Computer Science and Engineering graduate with a major in Data Science, working across computer vision, applied machine learning, and full-stack development."
    />
  );
}
