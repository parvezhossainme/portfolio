import type { LucideIcon } from 'lucide-react';

type MetaItem = {
  icon: LucideIcon;
  label: string;
};

interface PageHeaderProps {
  badge: string;
  icon: LucideIcon;
  title: string;
  accent: string;
  subtitle: string;
  meta?: MetaItem[];
}

export function PageHeader({
  badge,
  icon: BadgeIcon,
  title,
  accent,
  subtitle,
  meta,
}: PageHeaderProps) {
  return (
    <header className="border-b border-border pb-10">
      <p className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
        <BadgeIcon className="size-3.5 text-signal" aria-hidden />
        <span className="text-signal" aria-hidden>
          {'//'}
        </span>
        <span className="text-soft">{badge}</span>
      </p>

      <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.92] font-bold tracking-[-0.04em] uppercase">
        {title} <span className="text-signal">{accent}</span>
      </h1>

      <p className="mt-5 max-w-2xl border-l border-border pl-4 font-mono text-sm leading-relaxed text-dim sm:text-[0.95rem]">
        {subtitle}
      </p>

      {meta && meta.length > 0 ? (
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          {meta.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.14em] text-dim uppercase"
            >
              <Icon className="size-3.5 text-signal" aria-hidden />
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
