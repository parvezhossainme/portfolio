"use client";

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  Menu,
  Search,
  X,
  type LucideIcon,
} from 'lucide-react';

import { siteConfig } from '@/config/site.config';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';
import { OPEN_COMMAND_PALETTE_EVENT } from './command-palette';

const SECTION_IDS = ['about', 'expertise', 'projects', 'education', 'contact'];

const socialIcons: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  globe: Globe,
  mail: Mail,
};

const navItems = siteConfig.navigation.filter(
  (item) => item.href !== '/resume' && item.href !== '/#contact'
);

const iconLinks = [
  ...siteConfig.social
    .filter((social) => ['github', 'linkedin', 'globe'].includes(social.icon ?? ''))
    .map((social) => ({
      label: social.label,
      href: social.url,
      icon: socialIcons[social.icon ?? 'globe'] ?? Globe,
      external: !social.url.startsWith('mailto:'),
    })),
  {
    label: 'Resume',
    href: '/resume',
    icon: FileText,
    external: false,
  },
];

function hrefToId(href: string) {
  return href.includes('#') ? href.split('#')[1] : '';
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState('');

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
    <header className="site-header sticky top-0 z-50 bg-background/85 backdrop-blur-md">
      <div className="container-editorial flex h-[4.5rem] items-center justify-between gap-3 md:h-20">
        <Link
          href="/"
          className="group flex min-w-0 shrink items-center font-mono text-[0.95rem] font-bold tracking-wider sm:text-lg"
          aria-label={`${siteConfig.author} — home`}
        >
          <span className="mr-1.5 text-signal" aria-hidden>
            &gt;
          </span>
          <span className="truncate text-foreground transition-colors group-hover:text-signal">
            parvezhossainme
          </span>
          <span className="hero-cursor ml-0.5" aria-hidden>
            _
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'true' : undefined}
              className={cn(
                'font-mono text-[0.9rem] font-bold tracking-wider uppercase transition-colors',
                isActive(item.href)
                  ? 'text-signal'
                  : 'text-dim hover:text-foreground'
              )}
            >
              {isActive(item.href) ? (
                <span className="mr-1 text-signal" aria-hidden>
                  {'//'}
                </span>
              ) : null}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="mr-1 hidden items-center gap-1.5 xl:flex">
            {iconLinks.map(({ label, href, icon: Icon, external }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="icon-btn"
              >
                <Icon className="size-[1.15rem]" aria-hidden />
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
            aria-label="Open command palette"
            className="icon-btn hidden sm:inline-flex"
          >
            <Search className="size-[1.15rem]" aria-hidden />
          </button>

          <ThemeToggle className="icon-btn" />

          <Link
            href="/#contact"
            className="ml-1 hidden h-10 items-center gap-1 border border-border px-4 font-mono text-[0.8rem] font-bold tracking-wider text-foreground transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground md:inline-flex"
          >
            <span aria-hidden>[</span>
            Contact
            <span aria-hidden>]</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className="icon-btn lg:hidden"
          >
            {isOpen ? (
              <X className="size-[1.15rem]" />
            ) : (
              <Menu className="size-[1.15rem]" />
            )}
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
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive(item.href) ? 'true' : undefined}
                  className={cn(
                    'flex items-center justify-between py-4 font-mono text-[0.95rem] tracking-[0.14em] uppercase transition-colors',
                    isActive(item.href) ? 'text-signal' : 'text-soft hover:text-foreground'
                  )}
                >
                  <span>
                    <span className="mr-2 text-signal" aria-hidden>
                      {'//'}
                    </span>
                    {item.label}
                  </span>
                  <span className="text-dim" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {iconLinks.map(({ label, href, icon: Icon, external }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                onClick={() => setIsOpen(false)}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="icon-btn"
              >
                <Icon className="size-[1.15rem]" aria-hidden />
              </Link>
            ))}
          </div>

          <p className="mt-6 font-mono text-[0.6rem] tracking-[0.16em] text-dim uppercase">
            {siteConfig.links.email.replace('mailto:', '')}
          </p>
        </nav>
      </div>
    </header>
  );
}
