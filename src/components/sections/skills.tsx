"use client";

import { motion } from 'motion/react';

import { Badge } from '@/components/ui/badge';
import { skillGroups } from '@/config/content.config';
import { SectionHeading } from './section-heading';

export function SkillsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        index="03"
        label="toolkit"
        title="Skills &"
        accent="Stack"
        description="The technologies I reach for most, grouped by where they sit in the stack."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="cyber-chamfer cyber-edge [--chamfer-edge:var(--border)] bg-card p-6 transition-colors hover:[--chamfer-edge:var(--neon)]"
          >
            <h3 className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
              {group.category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
