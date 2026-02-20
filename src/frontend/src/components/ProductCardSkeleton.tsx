export default function ProductCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-6 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-2/3" />
        <div className="flex items-center justify-between">
          <div className="h-8 bg-muted rounded w-20" />
          <div className="h-10 bg-muted rounded w-24" />
        </div>
      </div>
    </div>
  );
}
