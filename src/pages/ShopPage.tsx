import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  MessageCircle,
  PackageSearch,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Drawer } from '@/components/ui/Drawer'
import { EmptyState } from '@/components/ui/EmptyState'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductFilters } from '@/components/product/ProductFilters'
import { CATEGORIES } from '@/data/categories'
import { BRANDS, FLAVORS, PRODUCTS } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { whatsappLink } from '@/lib/whatsapp'
import type { CategorySlug, Goal, ShopFilters, SortOption } from '@/types'

const DEFAULT_FILTERS: ShopFilters = {
  goal: 'all',
  category: 'all',
  brands: [],
  flavors: [],
  minPrice: 0,
  maxPrice: 6000,
  minRating: 0,
  inStockOnly: false,
}

const sortLabels: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  rating: 'Top rated',
  newest: 'Newest first',
}

const validSorts = Object.keys(sortLabels) as SortOption[]

function readFilters(params: URLSearchParams): ShopFilters {
  const goal = params.get('goal')
  const category = params.get('category')
  return {
    ...DEFAULT_FILTERS,
    goal: goal === 'gain' || goal === 'loss' ? goal : 'all',
    category: CATEGORIES.some((item) => item.slug === category)
      ? (category as CategorySlug)
      : 'all',
  }
}

export function ShopPage() {
  useDocumentTitle(
    'Shop Supplements',
    'Shop authentic whey protein, mass gainers, creatine, fat burners and more. Filter by goal, category, brand, price and rating.',
  )

  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState<ShopFilters>(() => readFilters(searchParams))
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [sort, setSort] = useState<SortOption>(() => {
    const value = searchParams.get('sort') as SortOption
    return validSorts.includes(value) ? value : 'featured'
  })
  const [visibleCount, setVisibleCount] = useState(12)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const lastParams = useRef(searchParams.toString())

  // Respond when navigation changes the shop URL (e.g. header search, goal cards).
  useEffect(() => {
    const current = searchParams.toString()
    if (current === lastParams.current) return
    lastParams.current = current
    setFilters(readFilters(searchParams))
    setQuery(searchParams.get('q') ?? '')
    const nextSort = searchParams.get('sort') as SortOption
    setSort(validSorts.includes(nextSort) ? nextSort : 'featured')
    setVisibleCount(12)
  }, [searchParams])

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 420)
    return () => window.clearTimeout(timer)
  }, [])

  function updateFilter<K extends keyof ShopFilters>(key: K, value: ShopFilters[K]) {
    setFilters((previous) => ({ ...previous, [key]: value }))
    setVisibleCount(12)
  }

  function clearFilters() {
    setFilters(DEFAULT_FILTERS)
    setQuery('')
    setVisibleCount(12)
  }

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase()

    const result = PRODUCTS.filter((product) => {
      if (filters.goal !== 'all' && product.goal !== filters.goal) return false
      if (filters.category !== 'all' && product.category !== filters.category) return false
      if (filters.brands.length && !filters.brands.includes(product.brand)) return false
      if (filters.flavors.length && !product.flavors.some((flavor) => filters.flavors.includes(flavor))) return false
      if (product.price < filters.minPrice || product.price > filters.maxPrice) return false
      if (product.rating < filters.minRating) return false
      if (filters.inStockOnly && product.stock === 0) return false

      if (term) {
        const haystack = [product.name, product.brand, product.categoryName, ...product.tags, ...product.flavors]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(term)) return false
      }
      return true
    })

    return result.sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'newest':
          return Number(b.isNew) - Number(a.isNew) || b.id.localeCompare(a.id)
        default:
          return Number(b.bestSeller) - Number(a.bestSeller) || b.rating - a.rating
      }
    })
  }, [filters, query, sort])

  const activeFilterCount =
    (filters.goal !== 'all' ? 1 : 0) +
    (filters.category !== 'all' ? 1 : 0) +
    filters.brands.length +
    filters.flavors.length +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.minPrice !== 0 || filters.maxPrice !== 6000 ? 1 : 0)

  const activeChips: { id: string; label: string; remove: () => void }[] = []
  if (filters.goal !== 'all') {
    activeChips.push({
      id: 'goal',
      label: filters.goal === 'gain' ? 'Weight gain' : 'Weight loss',
      remove: () => updateFilter('goal', 'all' as Goal | 'all'),
    })
  }
  if (filters.category !== 'all') {
    const categoryName = CATEGORIES.find((item) => item.slug === filters.category)?.name ?? filters.category
    activeChips.push({
      id: 'category',
      label: categoryName,
      remove: () => updateFilter('category', 'all'),
    })
  }
  filters.brands.forEach((brand) => {
    activeChips.push({
      id: `brand-${brand}`,
      label: brand,
      remove: () => updateFilter('brands', filters.brands.filter((item) => item !== brand)),
    })
  })
  filters.flavors.forEach((flavor) => {
    activeChips.push({
      id: `flavor-${flavor}`,
      label: flavor,
      remove: () => updateFilter('flavors', filters.flavors.filter((item) => item !== flavor)),
    })
  })
  if (filters.minRating > 0) {
    activeChips.push({
      id: 'rating',
      label: `${filters.minRating}★ & above`,
      remove: () => updateFilter('minRating', 0),
    })
  }
  if (filters.inStockOnly) {
    activeChips.push({
      id: 'stock',
      label: 'In stock',
      remove: () => updateFilter('inStockOnly', false),
    })
  }
  if (filters.minPrice !== 0 || filters.maxPrice !== 6000) {
    activeChips.push({
      id: 'price',
      label: `₹${filters.minPrice.toLocaleString('en-IN')}–₹${filters.maxPrice.toLocaleString('en-IN')}`,
      remove: () => {
        updateFilter('minPrice', 0)
        updateFilter('maxPrice', 6000)
      },
    })
  }
  if (query.trim()) {
    activeChips.push({
      id: 'query',
      label: `“${query.trim()}”`,
      remove: () => setQuery(''),
    })
  }

  const visibleProducts = filteredProducts.slice(0, visibleCount)
  const hasMore = visibleCount < filteredProducts.length

  const filterProps = {
    filters,
    brands: BRANDS,
    flavors: FLAVORS,
    onChange: updateFilter,
    onClear: clearFilters,
    resultCount: filteredProducts.length,
  }

  return (
    <div>
      <section className="border-b border-line bg-soft/60 dark:border-white/10 dark:bg-white/[0.025]">
        <div className="container-wide py-7 sm:py-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-2">The full shelf</p>
              <h1 className="display-title text-[2.6rem] sm:text-[3.6rem] lg:text-[4.2rem]">Shop all supplements.</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted dark:text-white/55">
                Authentic products, clear prices and filters that help you find the right formula for
                your goal. Not sure? Message the store.
              </p>
            </div>
            <a
              href={whatsappLink('Hi Shri Ram Nutrition! I need help choosing the right supplement.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start border-b border-ink/30 pb-1 text-xs font-semibold transition hover:border-gold dark:border-white/30 sm:self-auto"
            >
              <MessageCircle className="h-4 w-4 text-success" aria-hidden="true" />
              Need help choosing? WhatsApp us
            </a>
          </div>
        </div>
      </section>

      <section className="container-wide py-7 sm:py-10">
        <div className="mb-5 flex flex-col gap-3 sm:mb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setVisibleCount(12)
              }}
              placeholder="Search products, brands or flavours"
              className="input-base h-12 pl-10"
              aria-label="Search the shop"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setVisibleCount(12)
                }}
                className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-soft dark:hover:bg-white/10"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <p className="text-xs text-muted dark:text-white/50" aria-live="polite">
              <strong className="font-semibold text-ink dark:text-paper">{filteredProducts.length}</strong> product
              {filteredProducts.length === 1 ? '' : 's'}
            </p>
            <span className="h-4 w-px bg-line dark:bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-3 text-xs font-semibold transition hover:border-ink focus-ring dark:border-white/20 dark:hover:border-gold lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-ink">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <div className="relative">
              <label htmlFor="sort-products" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-products"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value as SortOption)
                  setVisibleCount(12)
                }}
                className="h-11 appearance-none rounded-md border border-line bg-paper pl-3 pr-9 text-xs font-medium focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink dark:border-white/20 dark:bg-ink"
              >
                {validSorts.map((value) => (
                  <option key={value} value={value}>
                    {sortLabels[value]}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" aria-hidden="true" />
            </div>
          </div>
        </div>

        {(activeChips.length > 0 || filters.brands.length > 0) && (
          <div className="mb-5 flex flex-wrap items-center gap-1.5">
            {activeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={chip.remove}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 text-[10px] font-medium transition hover:border-ink focus-ring dark:border-white/15 dark:bg-white/5 dark:hover:border-gold"
              >
                {chip.label}
                <X className="h-3 w-3 text-muted dark:text-white/45" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-11 px-2 text-[10px] font-semibold text-muted underline underline-offset-4 transition hover:text-ink dark:text-white/50 dark:hover:text-paper"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[248px_1fr] xl:grid-cols-[268px_1fr] xl:gap-8">
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-lg border border-line bg-paper px-4 dark:border-white/10 dark:bg-ink">
              <ProductFilters {...filterProps} />
            </div>
            <a
              href={whatsappLink('Hi Shri Ram Nutrition! I need help selecting supplements.')}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block rounded-lg border border-line bg-soft p-4 transition hover:border-ink dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-gold"
            >
              <p className="font-display text-sm font-semibold">Not sure what to buy?</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted dark:text-white/55">
                Send us your goal and budget. We will suggest a realistic stack.
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-success">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Chat on WhatsApp
              </span>
            </a>
          </aside>

          <div aria-busy={isLoading}>
            {isLoading ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <ProductCardSkeleton key={index} />
                ))}
              </div>
            ) : visibleProducts.length === 0 ? (
              <EmptyState
                icon={PackageSearch}
                title="No products match"
                description="Try widening your price range, removing a filter or searching for a different goal."
                action={
                  <Button variant="secondary" onClick={clearFilters}>
                    Clear filters
                  </Button>
                }
              />
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <div className="mt-8 flex flex-col items-center gap-3 border-t border-line pt-7 dark:border-white/10">
                  <p className="text-xs text-muted dark:text-white/45">
                    Showing {visibleProducts.length} of {filteredProducts.length} products
                  </p>
                  {hasMore ? (
                    <Button
                      variant="secondary"
                      onClick={() => setVisibleCount((count) => count + 8)}
                    >
                      Show more products
                    </Button>
                  ) : (
                    <p className="text-xs font-medium">You’ve reached the end of the shelf.</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filters"
        side="bottom"
        className="lg:hidden"
      >
        <div className="px-5 pb-3">
          <ProductFilters {...filterProps} />
          <div className="sticky bottom-0 -mx-5 mt-2 border-t border-line bg-paper px-5 py-3 dark:border-white/10 dark:bg-ink">
            <Button fullWidth onClick={() => setFiltersOpen(false)}>
              Show {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  )
}
