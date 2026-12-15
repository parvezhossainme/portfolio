"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ContactForm } from '@/components/sections/contact-form';
import { availability } from '@/config/content.config';
import { siteConfig } from '@/config/site.config';

export default function ContactCard() {
  return (
    <div className="border border-border bg-surface p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold tracking-tight uppercase">
        Send a message
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-dim">
        Tell me about the project, role, or idea. Prefer email? Write to{' '}
        <a
          href={siteConfig.links.email}
          className="text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal"
        >
          parvezhossainme@gmail.com
        </a>
        .
      </p>

      <div className="mt-6">
        <ContactForm />
      </div>

      <div className="mt-10 border-t border-border pt-6">
        <h3 className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.2em] text-dim uppercase">
          <span aria-hidden className="text-signal">
            {'//'}
          </span>
          Frequently asked
        </h3>
        <Accordion type="single" collapsible className="mt-3">
          <AccordionItem value="reply-time">
            <AccordionTrigger>How long does a reply take?</AccordionTrigger>
            <AccordionContent>
              {availability.responseTime}. If you have not heard back, feel free to
              send a follow-up email.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="work">
            <AccordionTrigger>What kind of work are you open to?</AccordionTrigger>
            <AccordionContent>
              Graduate and junior roles across AI/ML, data science, and full-stack
              development, as well as research collaborations and focused freelance
              projects.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="location">
            <AccordionTrigger>Where are you based?</AccordionTrigger>
            <AccordionContent>
              {availability.location}. I am comfortable working remotely with
              distributed teams.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
