"use client";

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';

import { siteConfig } from '@/config/site.config';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';
import { OPEN_COMMAND_PALETTE_EVENT } from './command-palette';

const SECTION_IDS = ['about', 'expertise', 'projects', 'education', 'contact'];

function hrefToId(href: string) {
  return href.includes('#') ? href.split('#')[1] : '';
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState('');

  React.useEffect(() => {
    setIsOpen(false);
    setActiveId('');
  }, [pathname]);

  React.useEffect(() => {
    if (pathname !== '/') return;

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => Boolean(node)
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.15, 0.5] }
    );

    const onScroll = () => {
      if (window.scrollY < 160) setActiveId('');
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  React.useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return pathname === '/' && activeId === hrefToId(href);
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-editorial flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${siteConfig.author} — home`}
        >
          <span className="flex size-9 items-center justify-center bg-foreground font-mono text-[0.7rem] font-semibold tracking-[0.08em] text-background">
            PH
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-mono text-[0.62rem] tracking-[0.22em] text-muted-foreground uppercase">
              MD Parvez
            </span>
            <span className="mt-1 text-[0.9rem] font-semibold tracking-[0.08em] uppercase">
              Hossain
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) =>
            item.href === '/resume' ? null : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'true' : undefined}
                className={cn(
                  'relative py-2 font-mono text-[0.68rem] tracking-[0.16em] uppercase transition-colors',
                  isActive(item.href)
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute inset-x-0 -bottom-px h-px origin-left bg-foreground transition-transform duration-200',
                    isActive(item.href) ? 'scale-x-100' : 'scale-x-0'
                  )}
                  aria-hidden
                />
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
            aria-label="Open command palette"
            className="hidden size-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            <Search className="size-[1.05rem]" />
          </button>

          <ThemeToggle />

          <Link
            href="/resume"
            className="ml-2 hidden h-9 items-center border border-foreground px-4 font-mono text-[0.65rem] tracking-[0.16em] uppercase transition-colors hover:bg-foreground hover:text-background md:inline-flex"
          >
            Resume
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className="flex size-10 items-center justify-center text-foreground lg:hidden"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="border-t border-border bg-background lg:hidden"
      >
        <nav aria-label="Mobile" className="container-editorial py-6">
          <ul className="divide-y divide-border border-y border-border">
            {[...siteConfig.navigation].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive(item.href) ? 'true' : undefined}
                  className={cn(
                    'flex items-center justify-between py-4 text-lg font-medium tracking-tight',
                    isActive(item.href) ? 'text-foreground' : 'text-muted-foreground'
                  )}
                >
                  {item.label}
                  <span className="font-mono text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
                    {item.href === '/resume' ? 'CV' : 'View'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {siteConfig.social.map((social) => (
              <a
                key={social.url}
                href={social.url}
                target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
