"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="cyber-grid cyber-grid-fade pointer-events-none absolute inset-0" />

      <div className="relative">
        <p className="font-mono text-xs tracking-[0.4em] text-destructive uppercase">
          system_fault
        </p>
        <h1 className="cyber-glitch mt-4 font-display text-5xl font-black tracking-widest uppercase sm:text-6xl">
          Runtime Error
        </h1>
        <p className="mx-auto mt-5 max-w-md font-mono text-sm text-muted-foreground">
          <span className="text-destructive">&gt;</span> something corrupted while rendering
          this view. You can retry the connection.
        </p>
        {error.digest && (
          <p className="mt-3 font-mono text-[0.65rem] text-muted-foreground/70">
            digest: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="glitch" onClick={reset}>
            Retry
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">Return home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
