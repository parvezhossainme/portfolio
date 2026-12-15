import Link from 'next/link';
import { ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react';

import { availability } from '@/config/content.config';
import { siteConfig } from '@/config/site.config';

const focus = ['AI & Machine Learning', 'Data Science', 'Full-Stack Development'];

const meta = [
  { label: 'Location', value: availability.location },
  { label: 'Status', value: availability.status, accent: true },
  { label: 'Focus', value: focus.join(' · ') },
  { label: 'Response', value: availability.responseTime },
];

const quickLinks = [
  { label: 'GitHub', href: siteConfig.links.github, icon: Github, external: true },
  { label: 'LinkedIn', href: siteConfig.links.linkedin, icon: Linkedin, external: true },
  { label: 'Resume', href: '/resume', icon: FileText, external: false },
];

function AnimatedWord({ text }: { text: string }) {
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">{text}</span>
      <span className="inline-flex items-baseline">
        <span
          aria-hidden="true"
          className="type-word"
          style={{
            width: `calc(${text.length}ch - ${text.length * 0.05}em)`,
            animationTimingFunction: `steps(${text.length}, end)`,
          }}
        >
          {text}
        </span>
        <span className="hero-cursor" aria-hidden>
          _
        </span>
      </span>
    </span>
  );
}

export function HeroSection() {
  return (
    <section className="border-b border-border" aria-labelledby="hero-title">
      <div className="container-editorial flex min-h-[calc(100svh-4.5rem)] flex-col md:min-h-[calc(100svh-5rem)]">
        <div className="flex flex-1 flex-col justify-center py-14 md:py-16">
          <p className="reveal font-mono text-xs tracking-[0.2em] text-signal uppercase">
            <span aria-hidden>{'//'}</span> SECTION_01
          </p>

          <h1
            id="hero-title"
            className="reveal reveal-delay-1 mt-7 font-display text-[clamp(56px,12vw,160px)] leading-none font-bold tracking-[-0.05em] text-foreground uppercase"
          >
            <span className="block">Hi all,</span>
            <span className="block">
              I&apos;m <AnimatedWord text="Parvez" />
            </span>
          </h1>

          <div className="reveal reveal-delay-2 mt-9 border-l-2 border-signal pl-4 sm:pl-5">
            <p className="max-w-xl font-mono text-[0.72rem] leading-relaxed tracking-[0.14em] text-soft uppercase sm:text-[0.8rem]">
              Computer Science &amp; Engineering Graduate
              <span className="mx-2 text-signal" aria-hidden>
                /
              </span>
              Data Science
            </p>
            <p className="mt-2 max-w-xl font-mono text-[0.64rem] leading-relaxed tracking-[0.12em] text-dim uppercase sm:text-[0.7rem]">
              Artificial Intelligence · Machine Learning · Full-Stack Development
            </p>
          </div>

          <p className="reveal reveal-delay-2 mt-7 max-w-2xl text-[0.95rem] leading-relaxed text-dim sm:text-base">
            Computer Science and Engineering graduate specialising in Data
            Science, with an interest in building intelligent software and
            practical web applications. I work across full-stack development,
            artificial intelligence, machine learning, and computer vision.
          </p>

          <div className="reveal reveal-delay-3 mt-9 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#projects"
                className="inline-flex h-12 items-center justify-center gap-2 border border-border bg-transparent px-6 font-mono text-[0.8rem] tracking-[0.16em] text-foreground uppercase transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
              >
                <span aria-hidden>[</span>
                View Projects
                <span aria-hidden>]</span>
              </Link>
              <Link
                href="/#contact"
                className="inline-flex h-12 items-center justify-center gap-2 border border-border px-6 font-mono text-[0.8rem] tracking-[0.16em] text-foreground uppercase transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
              >
                <span aria-hidden>[</span>
                Get in Touch
                <span aria-hidden>]</span>
              </Link>
            </div>

            <span aria-hidden className="h-px w-full bg-border sm:h-9 sm:w-px" />

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {quickLinks.map(({ label, href, icon: Icon, external }) => (
                <Link
                  key={label}
                  href={href}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-foreground uppercase transition-colors hover:text-signal"
                >
                  <Icon className="size-3.5 text-signal" aria-hidden />
                  {label}
                  {external ? (
                    <ArrowUpRight className="size-3 text-signal" aria-hidden />
                  ) : null}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px border-t border-border bg-border sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label} className="bg-background px-4 py-4 sm:px-5 sm:py-5">
              <dt className="font-mono text-[0.56rem] tracking-[0.2em] text-dim uppercase">
                {item.label}
              </dt>
              <dd
                className={
                  item.accent
                    ? 'mt-2 font-mono text-[0.72rem] leading-relaxed text-amber'
                    : 'mt-2 font-mono text-[0.72rem] leading-relaxed text-soft'
                }
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
