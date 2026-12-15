import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container-editorial flex min-h-[70vh] flex-col justify-center py-24">
      <p className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] uppercase">
        <span className="text-signal" aria-hidden>
          {'//'}
        </span>
        <span className="text-soft">Error 404</span>
      </p>
      <h1 className="mt-6 font-display text-6xl leading-none font-bold tracking-[-0.04em] uppercase sm:text-7xl">
        Page not found<span className="text-signal">.</span>
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-dim">
        The page you requested does not exist, or it may have moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="glitch">
          <Link href="/">Return home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/#projects">View projects</Link>
        </Button>
      </div>
    </div>
  );
}
