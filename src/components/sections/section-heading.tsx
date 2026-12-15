"use client";

import { motion } from 'motion/react';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  accent: string;
  description?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  accent,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="mb-12 max-w-2xl"
    >
      <p className="font-mono text-[0.65rem] tracking-[0.4em] uppercase">
        <span className="text-muted-foreground">[{index}]</span>{' '}
        <span className="text-primary">{label}</span>
      </p>
      <h2 className="mt-3 font-display text-3xl font-black tracking-wide uppercase sm:text-4xl">
        {title} <span className="cyber-text-glow text-primary">{accent}</span>
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>
      )}
    </motion.div>
  );
}
