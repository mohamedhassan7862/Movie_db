export default function SkeletonCard() {
  return (
    <div className="bg-surface-container rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-[2/3] skeleton" />
      <div className="p-3 space-y-2">
        <div className="h-3 skeleton rounded-full w-4/5" />
        <div className="h-2 skeleton rounded-full w-1/3" />
      </div>
    </div>
  )
}
