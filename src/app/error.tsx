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
    <div className="container-editorial flex min-h-[70vh] flex-col justify-center py-24">
      <p className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.2em] uppercase">
        <span className="text-signal" aria-hidden>
          {'//'}
        </span>
        <span className="text-soft">Runtime error</span>
      </p>
      <h1 className="mt-6 font-display text-5xl leading-none font-bold tracking-[-0.04em] uppercase sm:text-6xl">
        Something went wrong<span className="text-signal">.</span>
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-dim">
        This view could not be rendered. You can retry the request or return home.
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-[0.62rem] tracking-[0.1em] text-dim uppercase">
          Digest: {error.digest}
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="glitch" onClick={reset}>
          Retry
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </div>
  );
}
