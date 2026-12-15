"use client";

import { motion } from 'motion/react';
import { Brain, Code2, GitFork, Wrench, type LucideIcon } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { focusAreas } from '@/config/content.config';
import { SectionHeading } from './section-heading';

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  wrench: Wrench,
  brain: Brain,
  gitfork: GitFork,
};

export function BentoSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        index="01"
        label="what_i_do"
        title="Focus"
        accent="Areas"
        description="A quick read on the kind of problems I like to solve and where I'm heading."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {focusAreas.map((area, index) => {
          const Icon = iconMap[area.icon] ?? Code2;
          return (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-3">
                  <span className="cyber-chamfer-sm cyber-edge cyber-glow-sm [--chamfer-edge:var(--neon)] flex size-10 items-center justify-center border-0 bg-primary/10">
                    <Icon className="size-5 text-primary" />
                  </span>
                  <h3 className="font-display text-base font-bold tracking-wide uppercase">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
