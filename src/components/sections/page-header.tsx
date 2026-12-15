import type { LucideIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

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
      <Badge variant="outline" className="gap-2">
        <BadgeIcon className="size-3" aria-hidden />
        {badge}
      </Badge>

      <h1 className="mt-6 max-w-4xl text-4xl leading-[0.98] font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
        {title} <span className="text-muted-foreground">{accent}</span>
      </h1>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        {subtitle}
      </p>

      {meta && meta.length > 0 ? (
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          {meta.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.14em] text-muted-foreground uppercase"
            >
              <Icon className="size-3.5" aria-hidden />
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </header>
  );
}
