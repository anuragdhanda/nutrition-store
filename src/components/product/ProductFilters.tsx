import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { CATEGORIES } from '@/data/categories'
import { formatINR } from '@/lib/utils'
import type { CategorySlug, Goal, ShopFilters } from '@/types'

interface ProductFiltersProps {
  filters: ShopFilters
  brands: string[]
  flavors: string[]
  onChange: <K extends keyof ShopFilters>(key: K, value: ShopFilters[K]) => void
  onClear: () => void
  resultCount: number
}

const pricePresets = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000–2,500', min: 1000, max: 2500 },
  { label: '₹2,500–4,000', min: 2500, max: 4000 },
  { label: '₹4,000+', min: 4000, max: 6000 },
]

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-line py-4 dark:border-white/10">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 w-full items-center justify-between gap-3 text-left focus-ring"
        aria-expanded={open}
      >
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.16em]">{title}</span>
        <span className="text-muted dark:text-white/40" aria-hidden="true">
          {open ? '−' : '+'}
        </span>
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  )
}

/** Shared filter controls used by the desktop sidebar and mobile bottom sheet. */
export function ProductFilters({
  filters,
  brands,
  flavors,
  onChange,
  onClear,
  resultCount,
}: ProductFiltersProps) {
  const [showAllBrands, setShowAllBrands] = useState(false)
  const [showAllFlavors, setShowAllFlavors] = useState(false)
  const visibleBrands = showAllBrands ? brands : brands.slice(0, 8)
  const visibleFlavors = showAllFlavors ? flavors : flavors.slice(0, 8)

  const toggleListValue = (key: 'brands' | 'flavors', value: string) => {
    const current = filters[key]
    onChange(
      key,
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    )
  }

  const setPrice = (min: number, max: number) => {
    onChange('minPrice', Math.max(0, Math.min(min, max)))
    onChange('maxPrice', Math.min(6000, Math.max(min, max)))
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4 dark:border-white/10">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-gold" aria-hidden="true" />
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.14em]">Filters</h2>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex min-h-11 items-center gap-1.5 text-[11px] font-medium text-muted transition hover:text-ink focus-ring dark:text-white/50 dark:hover:text-paper"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" /> Clear all
        </button>
      </div>

      <FilterSection title="Goal">
        <div className="flex flex-wrap gap-1.5">
          {[
            { value: 'all' as const, label: 'All goals' },
            { value: 'gain' as const, label: 'Weight gain' },
            { value: 'loss' as const, label: 'Weight loss' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange('goal', option.value as Goal | 'all')}
              className={`min-h-11 rounded border px-3 text-[11px] font-medium transition focus-ring ${
                filters.goal === option.value
                  ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                  : 'border-line hover:border-ink dark:border-white/20 dark:hover:border-gold'
              }`}
              aria-pressed={filters.goal === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Category">
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() => onChange('category', 'all')}
            className={`flex min-h-11 w-full items-center gap-2.5 rounded px-1.5 text-left text-xs transition hover:bg-soft dark:hover:bg-white/5 ${
              filters.category === 'all' ? 'font-semibold' : 'text-muted dark:text-white/60'
            }`}
            aria-pressed={filters.category === 'all'}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${filters.category === 'all' ? 'bg-gold' : 'bg-transparent'}`}
              aria-hidden="true"
            />
            All products
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onChange('category', category.slug as CategorySlug | 'all')}
              className={`flex min-h-11 w-full items-center gap-2.5 rounded px-1.5 text-left text-xs transition hover:bg-soft dark:hover:bg-white/5 ${
                filters.category === category.slug
                  ? 'font-semibold'
                  : 'text-muted dark:text-white/60'
              }`}
              aria-pressed={filters.category === category.slug}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${filters.category === category.slug ? 'bg-gold' : 'bg-transparent'}`}
                aria-hidden="true"
              />
              {category.name}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <div className="mb-4 grid grid-cols-2 gap-2">
          <label className="block">
            <span className="mb-1 block text-[10px] text-muted dark:text-white/45">Min ₹</span>
            <input
              type="number"
              min={0}
              max={6000}
              value={filters.minPrice}
              onChange={(event) => setPrice(Number(event.target.value) || 0, filters.maxPrice)}
              className="input-base h-11 text-xs"
              aria-label="Minimum price"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] text-muted dark:text-white/45">Max ₹</span>
            <input
              type="number"
              min={0}
              max={6000}
              value={filters.maxPrice}
              onChange={(event) => setPrice(filters.minPrice, Number(event.target.value) || 6000)}
              className="input-base h-11 text-xs"
              aria-label="Maximum price"
            />
          </label>
        </div>
        <div className="space-y-3">
          <div>
            <div className="mb-1 flex justify-between text-[10px] text-muted dark:text-white/45">
              <span>Min {formatINR(filters.minPrice)}</span>
              <span>Max ₹6,000</span>
            </div>
            <input
              type="range"
              min={0}
              max={6000}
              step={100}
              value={filters.minPrice}
              onChange={(event) => setPrice(Number(event.target.value), filters.maxPrice)}
              className="h-1.5 w-full cursor-pointer accent-gold"
              aria-label="Minimum price slider"
            />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-[10px] text-muted dark:text-white/45">
              <span>Max {formatINR(filters.maxPrice)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={6000}
              step={100}
              value={filters.maxPrice}
              onChange={(event) => setPrice(filters.minPrice, Number(event.target.value))}
              className="h-1.5 w-full cursor-pointer accent-gold"
              aria-label="Maximum price slider"
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pricePresets.map((preset) => {
            const active = filters.minPrice === preset.min && filters.maxPrice === preset.max
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPrice(preset.min, preset.max)}
                className={`min-h-11 rounded-full border px-2.5 text-[10px] transition focus-ring ${
                  active
                    ? 'border-gold bg-gold/15 text-ink dark:text-gold'
                    : 'border-line text-muted hover:border-ink dark:border-white/15 dark:text-white/55 dark:hover:border-gold'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </FilterSection>

      <FilterSection title="Brand">
        <div className="space-y-0.5">
          {visibleBrands.map((brand) => (
            <label
              key={brand}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded px-1.5 text-xs transition hover:bg-soft dark:hover:bg-white/5"
            >
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleListValue('brands', brand)}
                className="h-4 w-4 rounded-sm accent-ink dark:accent-gold"
              />
              <span className={filters.brands.includes(brand) ? 'font-semibold' : 'text-muted dark:text-white/60'}>
                {brand}
              </span>
            </label>
          ))}
        </div>
        {brands.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllBrands((value) => !value)}
            className="mt-2 min-h-11 text-[11px] font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-gold dark:text-paper"
          >
            {showAllBrands ? 'Show fewer brands' : `Show all ${brands.length} brands`}
          </button>
        )}
      </FilterSection>

      <FilterSection title="Flavour">
        <div className="flex flex-wrap gap-1.5">
          {visibleFlavors.map((flavor) => (
            <button
              key={flavor}
              type="button"
              onClick={() => toggleListValue('flavors', flavor)}
              className={`min-h-11 rounded-full border px-2.5 text-[10px] transition focus-ring ${
                filters.flavors.includes(flavor)
                  ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                  : 'border-line text-muted hover:border-ink dark:border-white/15 dark:text-white/55 dark:hover:border-gold'
              }`}
              aria-pressed={filters.flavors.includes(flavor)}
            >
              {flavor}
            </button>
          ))}
        </div>
        {flavors.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllFlavors((value) => !value)}
            className="mt-2.5 min-h-11 text-[11px] font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
          >
            {showAllFlavors ? 'Show fewer flavours' : 'Show more flavours'}
          </button>
        )}
      </FilterSection>

      <FilterSection title="Rating">
        <div className="space-y-1">
          {[0, 4, 4.5].map((rating) => (
            <label
              key={rating}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded px-1.5 text-xs transition hover:bg-soft dark:hover:bg-white/5"
            >
              <input
                type="radio"
                name="rating-filter"
                checked={filters.minRating === rating}
                onChange={() => onChange('minRating', rating)}
                className="h-4 w-4 accent-ink dark:accent-gold"
              />
              <span className="text-muted dark:text-white/60">
                {rating === 0 ? 'All ratings' : `${rating}★ & above`}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Availability">
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded px-1.5 text-xs transition hover:bg-soft dark:hover:bg-white/5">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(event) => onChange('inStockOnly', event.target.checked)}
            className="h-4 w-4 accent-ink dark:accent-gold"
          />
          <span className="text-muted dark:text-white/60">In stock only</span>
        </label>
      </FilterSection>

      <div className="pt-4">
        <button
          type="button"
          onClick={onClear}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded border border-line text-[11px] font-semibold transition hover:border-ink dark:border-white/20 dark:hover:border-gold"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" /> Reset filters
        </button>
        <p className="mt-3 text-center text-[10px] text-muted dark:text-white/40">
          {resultCount} product{resultCount === 1 ? '' : 's'} match these filters
        </p>
      </div>
    </div>
  )
}
