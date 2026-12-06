import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ProductImageProps {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  eager?: boolean
}

/**
 * Product media wrapper with a built-in skeleton and lazy loading.
 * Local SVG packshots keep the prototype self-contained.
 */
export function ProductImage({
  src,
  alt,
  className,
  imageClassName,
  eager = false,
}: ProductImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-soft dark:bg-white/[0.05]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-contain transition-all duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
          imageClassName,
        )}
      />
    </div>
  )
}
