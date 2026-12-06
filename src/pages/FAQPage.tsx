import { useMemo, useState } from 'react'
import { ArrowRight, Mail, MessageCircle, Phone, Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Accordion } from '@/components/ui/Accordion'
import { Button, buttonStyles } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageIntro } from '@/components/ui/PageIntro'
import { FAQS } from '@/data/faqs'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/whatsapp'

const CATEGORY_LABELS: Record<'all' | 'orders' | 'products' | 'results' | 'delivery', string> = {
  all: 'All questions',
  orders: 'Orders & returns',
  products: 'Products',
  results: 'Results',
  delivery: 'Delivery',
}

type FaqCategory = keyof typeof CATEGORY_LABELS

export function FAQPage() {
  useDocumentTitle(
    'Frequently asked questions',
    'Answers about authenticity, delivery, COD, returns, diet consultations and results at Shri Ram Nutrition.',
  )

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<FaqCategory>('all')

  const categories = Object.keys(CATEGORY_LABELS) as FaqCategory[]
  const counts = useMemo(() => {
    const next: Record<string, number> = { all: FAQS.length }
    for (const faq of FAQS) next[faq.category] = (next[faq.category] ?? 0) + 1
    return next
  }, [])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return FAQS.filter((faq) => {
      const inCategory = category === 'all' || faq.category === category
      const inSearch =
        !term || faq.question.toLowerCase().includes(term) || faq.answer.toLowerCase().includes(term)
      return inCategory && inSearch
    })
  }, [category, search])

  const reset = () => {
    setSearch('')
    setCategory('all')
  }

  return (
    <>
      <PageIntro
        eyebrow="Help centre"
        title={
          <>
            Questions,
            <br />
            answered.
          </>
        }
        description="Authenticity, delivery, returns and results. If the answer is not here, the store is one message away."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'FAQs' }]}
        actions={
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I have a question that is not answered on the website.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ size: 'sm' })}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask the store
          </a>
        }
      />

      <section className="container-wide py-8 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
          <div className="min-w-0">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-white/40" aria-hidden="true" />
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search a question, e.g. COD or returns"
                className="input-base h-12 pl-10 pr-12"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded text-muted transition hover:bg-soft hover:text-ink focus-ring dark:hover:bg-white/10 dark:hover:text-paper"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="hide-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter questions by category">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition focus-ring',
                    category === item
                      ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                      : 'border-line bg-paper text-muted hover:border-ink hover:text-ink dark:border-white/15 dark:bg-ink dark:text-white/55 dark:hover:border-gold dark:hover:text-paper',
                  )}
                >
                  {CATEGORY_LABELS[item]}
                  <span className={cn('text-[10px]', category === item ? 'text-paper/60 dark:text-ink/50' : 'text-muted/70 dark:text-white/30')}>
                    {counts[item] ?? 0}
                  </span>
                </button>
              ))}
            </div>

            <div className="mb-3 mt-5 flex items-center justify-between gap-3">
              <p className="text-[11px] text-muted dark:text-white/40">
                Showing <strong className="font-semibold text-ink dark:text-paper">{filtered.length}</strong> of{' '}
                {FAQS.length} questions
              </p>
              {(search || category !== 'all') && (
                <button type="button" onClick={reset} className="text-[11px] font-semibold underline decoration-line underline-offset-4 hover:decoration-gold">
                  Reset filters
                </button>
              )}
            </div>

            {filtered.length > 0 ? (
              <Accordion items={filtered.map(({ id, question, answer }) => ({ id, question, answer }))} />
            ) : (
              <EmptyState
                icon={Search}
                title="No matching questions"
                description="Try a different phrase or browse all questions. Our team can also answer directly on WhatsApp."
                action={
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button variant="secondary" onClick={reset}>
                      Reset search
                    </Button>
                    <a
                      href={whatsappLink('Hi Shri Ram Nutrition! I could not find an answer on the website.')}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonStyles({ size: 'md' })}
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                }
              />
            )}

            <div className="mt-6 flex flex-col gap-3 rounded-lg border border-line bg-soft/50 p-4 dark:border-white/10 dark:bg-white/[0.035] sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-xs font-semibold">Looking for shipping timelines or the return process?</p>
                <p className="mt-1 text-[11px] text-muted dark:text-white/45">
                  The detailed policy is written out in plain language.
                </p>
              </div>
              <Link to="/shipping-returns" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                Shipping & returns <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="min-w-0">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="rounded-lg bg-ink p-5 text-paper dark:border dark:border-white/10">
                <p className="eyebrow text-paper/45">Still stuck?</p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">Talk to a person.</h2>
                <p className="mt-2 text-[11px] leading-relaxed text-paper/50">
                  No bots. Message or call the store and one of our team will help.
                </p>
                <div className="mt-4 space-y-2">
                  <a
                    href={whatsappLink('Hi Shri Ram Nutrition! I have a question.')}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: 'gold', size: 'sm', fullWidth: true })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                  </a>
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-paper/20 text-xs font-semibold text-paper transition hover:bg-paper/10"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phoneDisplay}
                  </a>
                </div>
                <p className="mt-3 text-center text-[10px] text-paper/30">{SITE.hours}</p>
              </div>

              <div className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/40">By email</p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 flex items-start gap-2 text-xs font-semibold leading-relaxed hover:underline"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {SITE.email}
                </a>
                <p className="mt-2 text-[10px] leading-relaxed text-muted dark:text-white/35">
                  Best for invoices, wholesale and longer enquiries.
                </p>
              </div>

              <div className="rounded-lg border border-line bg-soft/50 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/40">Quick links</p>
                <div className="mt-3 space-y-2">
                  {[
                    { label: 'Track an order', to: '/account' },
                    { label: 'Contact & store visit', to: '/contact' },
                    { label: 'Diet plans & journal', to: '/diet-plans' },
                  ].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="flex min-h-11 items-center justify-between gap-2 text-[11px] font-semibold text-muted transition hover:text-ink dark:text-white/50 dark:hover:text-paper"
                    >
                      {link.label}
                      <ArrowRight className="h-3 w-3 text-gold" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
