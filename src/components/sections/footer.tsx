import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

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

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <div>
      <h2 className="font-mono text-[0.62rem] tracking-[0.2em] text-muted-foreground uppercase">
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
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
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
    <footer className="border-t border-border">
      <div className="container-editorial py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex size-9 items-center justify-center bg-foreground font-mono text-[0.7rem] font-semibold tracking-[0.08em] text-background">
                PH
              </span>
              <span className="text-base font-semibold tracking-tight">
                {siteConfig.author}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Computer Science graduate working across data science, AI/ML, computer
              vision, and full-stack development.
            </p>
            <a
              href={siteConfig.links.email}
              className="mt-6 inline-block border-b border-foreground pb-0.5 font-mono text-sm tracking-wide text-foreground transition-opacity hover:opacity-60"
            >
              parvezhossainme@gmail.com
            </a>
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
          <p className="font-mono text-[0.62rem] tracking-[0.1em] text-muted-foreground uppercase">
            © {year} {siteConfig.author}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="font-mono text-[0.62rem] tracking-[0.1em] text-muted-foreground uppercase">
              Next.js · Tailwind CSS
            </p>
            <a
              href="#top"
              className="font-mono text-[0.62rem] tracking-[0.1em] text-foreground uppercase transition-opacity hover:opacity-60"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
