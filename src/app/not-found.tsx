import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="cyber-grid cyber-grid-fade pointer-events-none absolute inset-0" />

      <div className="relative">
        <p className="font-mono text-xs tracking-[0.4em] text-primary uppercase">
          error_404
        </p>
        <h1 className="cyber-glitch mt-4 font-display text-6xl font-black tracking-widest uppercase sm:text-8xl">
          404
        </h1>
        <p className="mx-auto mt-5 max-w-md font-mono text-sm text-muted-foreground">
          <span className="text-primary">&gt;</span> signal lost — the route you requested
          does not exist in this sector.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="glitch">
            <Link href="/">Return home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">View projects</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
