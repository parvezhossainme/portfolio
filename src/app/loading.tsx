export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <div className="flex items-center gap-2 font-mono text-xs tracking-[0.35em] text-primary uppercase">
        <span className="size-2 animate-pulse rounded-full bg-primary" />
        loading_sector
      </div>
      <div className="h-px w-40 overflow-hidden bg-border">
        <span className="block h-full w-1/2 animate-[scan_1.4s_ease-in-out_infinite] bg-primary" />
      </div>
    </div>
  );
}
