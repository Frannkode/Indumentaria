export default function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-dark-3 bg-dark-2">
      <div className="aspect-[3/4] skeleton-shimmer" />
      <div className="space-y-2 p-3">
        <div className="h-4 w-3/4 rounded skeleton-shimmer" />
        <div className="h-3 w-1/2 rounded skeleton-shimmer" />
        <div className="h-5 w-1/3 rounded skeleton-shimmer" />
        <div className="h-8 w-full rounded-md skeleton-shimmer" />
      </div>
    </div>
  )
}
