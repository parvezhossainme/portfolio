import Link from 'next/link';
import {
  ArrowUpRight,
  Github,
  Globe,
  Linkedin,
  Mail,
  type LucideIcon,
} from 'lucide-react';

import { siteConfig } from '@/config/site.config';

const navigate = [
  { label: 'About', href: '/#about' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Projects', href: '/projects' },
  { label: 'Education', href: '/#education' },
  { label: 'Writing', href: '/posts' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

const elsewhere = [
  { label: 'GitHub', href: siteConfig.links.github, external: true },
  { label: 'LinkedIn', href: siteConfig.links.linkedin, external: true },
  { label: 'Website', href: siteConfig.links.website, external: true },
  { label: 'Email', href: siteConfig.links.email },
];

const legal = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Sitemap', href: '/sitemap.xml' },
  { label: 'RSS', href: '/rss.xml' },
];

const socialIcons: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  globe: Globe,
  mail: Mail,
};

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <div>
      <h2 className="flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.2em] text-dim uppercase">
        <span aria-hidden className="text-signal">
          {'//'}
        </span>
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              {...(link.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="inline-flex items-center gap-1 font-mono text-[0.72rem] text-soft transition-colors hover:text-signal"
            >
              {link.label}
              {link.external ? <ArrowUpRight className="size-3" aria-hidden /> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-border">
      <div className="container-editorial py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="group inline-flex items-center font-mono text-[0.95rem] tracking-[0.08em]"
            >
              <span className="mr-1.5 text-signal" aria-hidden>
                &gt;
              </span>
              <span className="text-foreground transition-colors group-hover:text-signal">
                parvezhossainme
              </span>
              <span className="hero-cursor ml-0.5" aria-hidden>
                _
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-dim">
              Computer Science graduate working across data science, AI/ML, computer
              vision, and full-stack development.
            </p>
            <a
              href={siteConfig.links.email}
              className="mt-5 inline-block font-mono text-[0.78rem] tracking-wide text-signal underline decoration-signal/30 underline-offset-4 transition-colors hover:decoration-signal"
            >
              parvezhossainme@gmail.com
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {siteConfig.social.map((social) => {
                const Icon = socialIcons[social.icon ?? 'globe'] ?? Globe;
                const external = !social.url.startsWith('mailto:');

                return (
                  <a
                    key={social.url}
                    href={social.url}
                    aria-label={social.label}
                    {...(external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="icon-btn"
                  >
                    <Icon className="size-4" aria-hidden />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            <FooterColumn title="Navigate" links={navigate} />
            <FooterColumn
              title="Tools"
              links={siteConfig.tools.map((tool) => ({
                label: tool.label,
                href: tool.href,
                external: tool.external,
              }))}
            />
            <FooterColumn title="Elsewhere" links={elsewhere} />
            <FooterColumn title="Legal" links={legal} />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.6rem] tracking-[0.1em] text-dim uppercase">
            © {year} {siteConfig.author}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-mono text-[0.6rem] tracking-[0.1em] text-dim uppercase">
              Next.js · Tailwind CSS
            </p>
            <Link
              href="/admin"
              aria-label="Owner login"
              className="font-mono text-[0.6rem] tracking-[0.1em] text-dim uppercase transition-colors hover:text-signal"
            >
              PHME
            </Link>
            <a
              href="#top"
              className="font-mono text-[0.6rem] tracking-[0.1em] text-soft uppercase transition-colors hover:text-signal"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
