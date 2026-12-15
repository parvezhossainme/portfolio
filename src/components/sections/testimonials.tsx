"use client";

import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

import { testimonials } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function TestimonialsSection() {
  // Hidden until real testimonials are added in content.config.ts.
  if (testimonials.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        index="05"
        label="signal"
        title="What People"
        accent="Say"
        description="Kind words from people I've worked with."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.blockquote
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="cyber-chamfer cyber-edge [--chamfer-edge:var(--border)] flex flex-col gap-4 bg-card p-6 transition-colors hover:[--chamfer-edge:var(--neon)]"
          >
            <Quote className="size-5 text-primary" />
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              {item.quote}
            </p>
            <footer className="border-t border-border/60 pt-4">
              <p className="font-display text-sm font-bold tracking-wide uppercase">
                {item.name}
              </p>
              <p className="font-mono text-xs text-muted-foreground">{item.role}</p>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
