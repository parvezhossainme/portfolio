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
    <main className="container-editorial flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow">
        <span className="text-foreground">Error</span>
        <span className="mx-2 text-border">/</span>
        Runtime
      </p>
      <h1 className="mt-6 text-5xl leading-none font-semibold tracking-[-0.05em] sm:text-6xl">
        Something went wrong.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
        This view could not be rendered. You can retry the request or return home.
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-[0.62rem] tracking-[0.1em] text-muted-foreground uppercase">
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
    </main>
  );
}
