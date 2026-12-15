"use client";

import { motion } from 'motion/react';
import { Briefcase, MapPin } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { experience } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        index="02"
        label="trajectory"
        title="Work"
        accent="Experience"
        description="Where I've been building, and what I owned while I was there."
      />

      <div className="relative">
        {/* Timeline spine */}
        <span className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:left-[9px]" />

        <ol className="space-y-10">
          {experience.map((item, index) => (
            <motion.li
              key={`${item.role}-${item.company}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative pl-8 sm:pl-10"
            >
              <span
                className={`cyber-glow-sm absolute top-1.5 left-0 size-[15px] rounded-full border-2 bg-background sm:size-[19px] ${
                  item.current ? 'border-primary' : 'border-border'
                }`}
              />

              <div className="cyber-chamfer cyber-edge [--chamfer-edge:var(--border)] bg-card p-5 transition-colors hover:[--chamfer-edge:var(--neon)] sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="font-display text-lg font-bold tracking-wide uppercase">
                    {item.role}
                  </h3>
                  {item.current && <Badge variant="outline">Current</Badge>}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5 text-primary">
                    <Briefcase className="size-3.5" />
                    {item.company}
                  </span>
                  <span>{item.period}</span>
                  {item.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="size-3.5" />
                      {item.location}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                {item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="text-primary">&gt;</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
