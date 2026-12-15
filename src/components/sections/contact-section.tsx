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
    value: 'linkedin.com/in/parvezhossain',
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
      <div className="container-editorial py-20 md:py-28">
        <SectionHeading
          index="08"
          label="Contact"
          title="Have a project, research idea, or opportunity in mind?"
          description="Let's connect. I am open to graduate roles, junior AI/ML or full-stack positions, research collaborations, and interesting freelance work."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a
              href={siteConfig.links.email}
              className="inline-block border-b border-foreground pb-1 text-xl leading-snug font-semibold tracking-tight break-all text-foreground transition-opacity hover:opacity-60 sm:text-2xl"
            >
              parvezhossainme@gmail.com
            </a>

            <dl className="mt-8 border-t border-border">
              {details.slice(1).map((detail) => (
                <div
                  key={detail.label}
                  className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-border py-3.5"
                >
                  <dt className="font-mono text-[0.6rem] tracking-[0.16em] text-muted-foreground uppercase">
                    {detail.label}
                  </dt>
                  <dd>
                    <a
                      href={detail.href}
                      {...(detail.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="inline-flex items-center gap-1.5 text-sm text-foreground transition-opacity hover:opacity-60"
                    >
                      {detail.value}
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-2 font-mono text-[0.6rem] tracking-[0.12em] text-muted-foreground uppercase">
              <p>{availability.location}</p>
              <p>{availability.status}</p>
              <p>{availability.responseTime}</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border p-6 sm:p-8">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Send a message
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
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
