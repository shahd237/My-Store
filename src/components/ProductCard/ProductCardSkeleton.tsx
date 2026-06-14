export function ProductCardSkeleton() {
  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
      aria-hidden="true"
    >
      <div className="aspect-square animate-pulse bg-paper" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="h-3 w-1/3 animate-pulse rounded-full bg-paper" />
        <div className="h-4 w-full animate-pulse rounded-full bg-paper" />
        <div className="h-4 w-2/3 animate-pulse rounded-full bg-paper" />
        <div className="mt-auto h-3 w-1/2 animate-pulse rounded-full bg-paper" />
      </div>
    </div>
  );
}
