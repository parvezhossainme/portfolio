"use client";

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, CalendarClock, FileText, Mail, MapPin, Radio } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site.config';
import { availability } from '@/config/content.config';

const details = [
  { icon: Radio, label: 'Status', value: availability.status },
  { icon: MapPin, label: 'Location', value: availability.location },
  { icon: CalendarClock, label: 'Response', value: availability.responseTime },
];

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="cyber-chamfer cyber-edge [--chamfer-edge:color-mix(in_oklab,var(--neon)_45%,transparent)] cyber-glow-sm relative overflow-hidden bg-muted/20 p-8 backdrop-blur-sm sm:p-12"
      >
        <div className="cyber-grid cyber-grid-fade pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="cyber-cursor font-mono text-xs tracking-[0.35em] text-primary uppercase">
              ready_to_build
            </p>
            <h2 className="mt-4 font-display text-3xl font-black tracking-wide uppercase sm:text-4xl">
              Let&apos;s build something
              <span className="cyber-text-glow block text-primary">worth shipping</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Have a product to ship, a tool to build, or a role to fill? I&apos;m always
              open to interesting problems and collaborations.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="glitch">
                <Link href="/contact">
                  Start a project
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={siteConfig.links.email}>
                  <Mail className="size-4" />
                  Email me
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/resume">
                  <FileText className="size-4" />
                  Resume
                </Link>
              </Button>
            </div>
          </div>

          <dl className="w-full max-w-sm shrink-0 space-y-4 border-t border-border/60 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <dt className="font-mono text-[0.6rem] tracking-[0.3em] text-muted-foreground uppercase">
                    {label}
                  </dt>
                  <dd className="font-mono text-sm text-foreground">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}
