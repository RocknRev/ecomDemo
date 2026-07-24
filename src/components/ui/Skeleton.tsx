import React from 'react'
import { cn } from '../../lib/utils'

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

const Skeleton: React.FC<SkeletonProps> = ({ className, ...props }) => (
  <div
    className={cn('animate-pulse rounded-lg bg-muted', className)}
    {...props}
  />
)

export const ProductCardSkeleton: React.FC = () => (
  <div className="bg-card border border-border rounded-lg p-4">
    <Skeleton className="w-full h-40 mb-4" />
    <Skeleton className="h-4 w-3/4 mb-2" />
    <Skeleton className="h-4 w-1/2 mb-4" />
    <Skeleton className="h-10 w-full" />
  </div>
)

export const ProductListSkeleton: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
    {[...Array(8)].map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
)

export { Skeleton }
export default Skeleton
