import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { availability } from '@/config/content.config';
import { siteConfig } from '@/config/site.config';

const focus = ['AI & Machine Learning', 'Data Science', 'Full-Stack Development'];

const meta = [
  { label: 'Based in', value: availability.location },
  { label: 'Status', value: availability.status },
  { label: 'Focus', value: focus.join(' · ') },
];

export function HeroSection() {
  return (
    <section className="border-b border-border" aria-labelledby="hero-title">
      <div className="container-editorial">
        <div className="grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="eyebrow reveal">
              <span className="text-foreground">01</span>
              <span className="mx-2 text-border">/</span>
              Introduction
            </p>

            <h1
              id="hero-title"
              className="reveal reveal-delay-1 mt-8 text-[clamp(3.3rem,9.2vw,8.6rem)] leading-[0.86] font-semibold tracking-[-0.06em] uppercase"
            >
              MD Parvez
              <span className="mt-1 block text-muted-foreground">Hossain</span>
            </h1>

            <div className="reveal reveal-delay-2 mt-9 max-w-2xl">
              <p className="font-mono text-[0.72rem] leading-relaxed tracking-[0.16em] text-foreground uppercase sm:text-[0.78rem]">
                Computer Science & Engineering Graduate
                <span className="mx-2 text-border">/</span>
                Data Science
              </p>
              <p className="mt-2 font-mono text-[0.68rem] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase sm:text-[0.72rem]">
                Artificial Intelligence · Machine Learning · Full-Stack Development
              </p>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Computer Science and Engineering graduate specialising in Data
                Science, with an interest in building intelligent software and
                practical web applications. I work across full-stack development,
                artificial intelligence, machine learning, and computer vision.
              </p>
            </div>

            <div className="reveal reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" variant="glitch">
                <Link href="/#projects">
                  View Projects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/#contact">
                  Get in Touch
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                { label: 'GitHub', href: siteConfig.links.github, external: true },
                { label: 'LinkedIn', href: siteConfig.links.linkedin, external: true },
                { label: 'Resume', href: '/resume', external: false },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  {...(link.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group inline-flex items-center gap-1.5 border-b border-border pb-1 font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:border-foreground hover:text-foreground"
                >
                  {link.label}
                  <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-border">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-4"
                >
                  <dt className="font-mono text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 font-mono text-[0.6rem] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase">
              {availability.responseTime}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
