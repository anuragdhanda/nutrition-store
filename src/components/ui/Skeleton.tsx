import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

/** Base shimmer block used while media or mock content loads. */
export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn('skeleton rounded-md', className)} aria-hidden="true" />
}

/** Matching placeholder for the real product card dimensions. */
export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-md border border-line bg-paper p-2 dark:border-white/10 dark:bg-ink">
      <Skeleton className="aspect-square w-full" />
      <div className="space-y-2 px-1 pb-1 pt-4">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="mt-3 h-5 w-24" />
      </div>
    </div>
  )
}
