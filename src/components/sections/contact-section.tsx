import { ArrowUpRight } from 'lucide-react';

import { availability } from '@/config/content.config';
import { siteConfig } from '@/config/site.config';
import { ContactForm } from './contact-form';
import { SectionHeading } from './section-heading';

const details = [
  {
    label: 'Email',
    value: 'parvezhossainme@gmail.com',
    href: siteConfig.links.email,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/parvezhossainme',
    href: siteConfig.links.github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/parvezhossainme',
    href: siteConfig.links.linkedin,
    external: true,
  },
  {
    label: 'Website',
    value: 'parvezhossainme.com',
    href: siteConfig.links.website,
    external: true,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="container-editorial py-16 md:py-24">
        <SectionHeading
          index="08"
          label="Contact"
          title="Reach out."
          description="Let's connect. I am open to graduate roles, junior AI/ML or full-stack positions, research collaborations, and interesting freelance work."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.56rem] tracking-[0.2em] text-dim uppercase">
              <span className="text-signal" aria-hidden>
                {'//'}
              </span>{' '}
              Email
            </p>
            <a
              href={siteConfig.links.email}
              className="mt-2 inline-block font-mono text-lg leading-snug font-bold tracking-tight break-all text-signal underline decoration-signal/30 underline-offset-8 transition-colors hover:decoration-signal sm:text-xl"
            >
              parvezhossainme@gmail.com
            </a>

            <dl className="mt-8 border-t border-border">
              {details.slice(1).map((detail) => (
                <div
                  key={detail.label}
                  className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 border-b border-border py-3.5"
                >
                  <dt className="font-mono text-[0.6rem] tracking-[0.16em] text-dim uppercase">
                    {detail.label}
                  </dt>
                  <dd>
                    <a
                      href={detail.href}
                      {...(detail.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[0.78rem] break-all text-soft transition-colors hover:text-signal"
                    >
                      {detail.value}
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-2 font-mono text-[0.6rem] tracking-[0.12em] uppercase">
              <p className="text-dim">{availability.location}</p>
              <p className="text-amber">{availability.status}</p>
              <p className="text-dim">{availability.responseTime}</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-surface p-6 sm:p-8">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground uppercase">
                <span aria-hidden className="text-signal">
                  {'//'}
                </span>
                Send a message
              </h3>
              <p className="mt-2 font-mono text-[0.62rem] tracking-[0.1em] text-dim uppercase">
                Delivered to my inbox through Formspree.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
