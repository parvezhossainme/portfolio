import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('relative', className)}>
      <span className="ghost-number" aria-hidden>
        {index}
      </span>

      <p className="relative font-mono text-xs leading-none tracking-[0.2em] text-signal uppercase">
        <span aria-hidden>{'//'}</span> SECTION_{index}
        <span className="sr-only"> — {label}</span>
      </p>

      <h2 className="terminal-title relative mt-5 max-w-4xl text-foreground">
        {title}
      </h2>

      {description ? (
        <p className="relative mt-6 max-w-2xl border-l border-border pl-4 font-mono text-sm leading-relaxed text-dim sm:text-[0.95rem]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
