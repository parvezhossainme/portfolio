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
    <div className={cn('grid gap-6 lg:grid-cols-12 lg:gap-10', className)}>
      <div className="lg:col-span-6">
        <p className="eyebrow">
          <span className="text-foreground">{index}</span>
          <span className="mx-2 text-border">/</span>
          {label}
        </p>
        <h2 className="mt-5 max-w-xl text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8 lg:pt-1">
          {description}
        </p>
      ) : null}
    </div>
  );
}
