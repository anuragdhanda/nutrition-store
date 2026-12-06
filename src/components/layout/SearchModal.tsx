import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { PRODUCTS } from '@/data/products'
import { formatINR } from '@/lib/utils'
import { useUiStore } from '@/store/uiStore'

const TRENDING = ['Whey protein', 'Mass gainer', 'Creatine', 'Fat burner', 'Multivitamin']

/** Header search with instant local results and a full shop search link. */
export function SearchModal() {
  const open = useUiStore((state) => state.searchOpen)
  const closeSearch = useUiStore((state) => state.closeSearch)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 90)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return PRODUCTS.filter((product) =>
      [product.name, product.brand, product.categoryName, ...product.tags]
        .join(' ')
        .toLowerCase()
        .includes(term),
    ).slice(0, 6)
  }, [query])

  const submitSearch = (term: string) => {
    const value = term.trim()
    closeSearch()
    navigate(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop')
  }

  return (
    <Modal open={open} onClose={closeSearch} title="Search the store" size="md">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          submitSearch(query)
        }}
        className="relative"
        role="search"
      >
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          id="product-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search whey, gainers, creatine…"
          className="input-base h-12 pl-10 pr-24"
          aria-label="Search products"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-16 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-soft dark:hover:bg-white/10"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button
          type="submit"
          className="absolute right-1 top-1/2 min-h-11 -translate-y-1/2 rounded bg-ink px-3 text-xs font-semibold text-paper transition hover:bg-ink/90 dark:bg-paper dark:text-ink"
        >
          Search
        </button>
      </form>

      {!query && (
        <div className="mt-6">
          <p className="eyebrow mb-3">Popular searches</p>
          <div className="flex flex-wrap gap-2">
            {TRENDING.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term)
                  inputRef.current?.focus()
                }}
                className="min-h-11 rounded-full border border-line px-3.5 text-xs transition hover:border-ink hover:bg-soft focus-ring dark:border-white/20 dark:hover:border-gold dark:hover:bg-white/5"
              >
                {term}
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-md border border-line bg-soft/60 p-4 dark:border-white/10 dark:bg-white/[0.035]">
            <p className="text-xs leading-relaxed text-muted dark:text-white/60">
              Not sure what to take? Call the store and tell us your goal — we will recommend a simple,
              honest starting point.
            </p>
          </div>
        </div>
      )}

      {query && (
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs text-muted dark:text-white/50">
              {results.length} result{results.length === 1 ? '' : 's'} for “{query}”
            </p>
            <button
              type="button"
              onClick={() => submitSearch(query)}
              className="inline-flex items-center gap-1 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold"
            >
              View all <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          {results.length === 0 ? (
            <div className="rounded-md border border-dashed border-line p-8 text-center dark:border-white/15">
              <p className="text-sm font-semibold">No products found</p>
              <p className="mt-1 text-xs text-muted dark:text-white/50">
                Try a brand, category or goal like “mass gainer”.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      closeSearch()
                      navigate(`/product/${product.slug}`)
                    }}
                    className="flex w-full items-center gap-3 rounded-md p-2 text-left transition hover:bg-soft focus-ring dark:hover:bg-white/5"
                  >
                    <img
                      src={product.images[0]}
                      alt=""
                      className="h-16 w-14 rounded bg-soft object-contain p-1 dark:bg-white/5"
                      loading="lazy"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/45">
                        {product.brand}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold">{product.name}</span>
                      <span className="mt-0.5 block text-xs text-muted dark:text-white/50">
                        {formatINR(product.price)} · {product.categoryName}
                      </span>
                    </span>
                    <Badge variant={product.goal === 'gain' ? 'gold' : 'success'}>
                      {product.goal === 'gain' ? 'Gain' : 'Loss'}
                    </Badge>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Modal>
  )
}
