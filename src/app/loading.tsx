export default function Loading() {
  return (
    <div className="container-editorial flex min-h-[50vh] flex-col justify-center py-24">
      <p className="font-mono text-[0.62rem] tracking-[0.18em] text-dim uppercase">
        <span className="text-signal" aria-hidden>
          {'//'}
        </span>{' '}
        Loading…
      </p>
      <div className="mt-4 h-px w-40 overflow-hidden bg-border">
        <span className="block h-full w-1/2 animate-pulse bg-signal" />
      </div>
    </div>
  );
}
