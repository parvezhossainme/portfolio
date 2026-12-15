import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="container-editorial flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow">
        <span className="text-foreground">404</span>
        <span className="mx-2 text-border">/</span>
        Not found
      </p>
      <h1 className="mt-6 text-6xl leading-none font-semibold tracking-[-0.05em] sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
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
    </main>
  );
}
