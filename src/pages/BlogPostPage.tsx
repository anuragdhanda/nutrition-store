import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Copy,
  MessageCircle,
  Share2,
  Tag,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { buttonStyles } from '@/components/ui/Button'
import { PageIntro } from '@/components/ui/PageIntro'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { BLOG_POSTS, getBlogPost } from '@/data/blog'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { formatDate, slugify } from '@/lib/utils'
import { whatsappLink } from '@/lib/whatsapp'
import { useToastStore } from '@/store/toastStore'

export function BlogPostPage() {
  const { slug } = useParams()
  const post = slug ? getBlogPost(slug) : undefined
  useDocumentTitle(post ? post.title : 'Guide not found', post?.excerpt)

  const addToast = useToastStore((state) => state.addToast)

  if (!post) {
    return (
      <>
        <PageIntro
          eyebrow="Journal"
          title="Guide not found."
          description="The article you are looking for may have moved. The full journal is still here."
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Diet plans', to: '/diet-plans' }, { label: 'Not found' }]}
        />
        <section className="container-wide py-12 sm:py-16">
          <div className="mx-auto max-w-lg rounded-lg border border-dashed border-line p-8 text-center dark:border-white/15">
            <BookOpen className="mx-auto h-8 w-8 text-gold" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-semibold">That page is not in the journal.</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted dark:text-white/55">
              Go back to the journal for weight gain, fat loss, nutrition and training guides.
            </p>
            <Link to="/diet-plans" className={buttonStyles({ size: 'md', className: 'mt-5' })}>
              Browse all guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </>
    )
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareMessage = `${post.title} — ${shareUrl}`
  const sameCategory = BLOG_POSTS.filter((item) => item.slug !== post.slug && item.category === post.category)
  const otherPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug && item.category !== post.category)
  const related = [...sameCategory, ...otherPosts].slice(0, 3)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      addToast({ type: 'success', title: 'Link copied', description: 'Share it with someone who needs it.' })
    } catch {
      addToast({ type: 'error', title: 'Could not copy the link', description: 'Copy the address from your browser instead.' })
    }
  }

  return (
    <>
      <PageIntro
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Diet plans', to: '/diet-plans' },
          { label: post.category },
        ]}
        actions={
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles({ variant: 'secondary', size: 'sm' })}
            >
              <Share2 className="h-4 w-4" aria-hidden="true" /> Share
            </a>
            <button type="button" onClick={copyLink} className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
              <Copy className="h-4 w-4" aria-hidden="true" /> Copy link
            </button>
          </div>
        }
      >
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted dark:text-white/45">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {formatDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5" aria-hidden="true" /> {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> By the Shri Ram Nutrition team
          </span>
        </div>
      </PageIntro>

      <article className="container-wide py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-lg border border-line bg-soft dark:border-white/10 dark:bg-white/5">
              <img
                src={post.image}
                alt=""
                className="aspect-[16/9] w-full object-cover"
                loading="eager"
              />
            </div>

            <p className="mt-6 border-l-2 border-gold pl-4 font-display text-xl font-medium leading-snug text-ink dark:text-paper sm:text-2xl">
              {post.excerpt}
            </p>

            <div className="mt-8 space-y-9">
              {post.sections.map((section) => {
                const id = slugify(section.heading)
                return (
                  <section key={section.heading} aria-labelledby={id} className="scroll-mt-28">
                    <h2 id={id} className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-[1.75rem]">
                      {section.heading}
                    </h2>
                    <p className="mt-3 text-sm leading-[1.8] text-muted dark:text-white/60 sm:text-[15px]">
                      {section.body}
                    </p>
                    {section.list && (
                      <ul className="mt-4 space-y-2.5 rounded-lg border border-line bg-soft/50 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                        {section.list.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                )
              })}
            </div>

            <div className="mt-9 rounded-lg border border-line bg-paper p-5 dark:border-white/10 dark:bg-ink sm:p-6">
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted dark:text-white/35">A note on results</p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted dark:text-white/50">
                This guide is general education, not medical advice. Results vary with diet, training, sleep and
                individual genetics. Speak to a qualified professional before starting a supplement, especially if
                you are pregnant, nursing or on medication.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/diet-plans"
                className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-muted transition hover:text-ink dark:text-white/50 dark:hover:text-paper"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the journal
              </Link>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" /> Share on WhatsApp
                </a>
                <Link to="/shop" className={buttonStyles({ size: 'sm' })}>
                  Shop the essentials <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <aside className="min-w-0">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="rounded-lg border border-line bg-paper p-4 dark:border-white/10 dark:bg-ink sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.14em]">In this guide</p>
                  <Badge variant="soft">{post.sections.length} sections</Badge>
                </div>
                <ol className="mt-3 space-y-2">
                  {post.sections.map((section, index) => (
                    <li key={section.heading} className="flex gap-2.5 text-[11px] leading-snug">
                      <span className="font-display text-[10px] text-gold">{String(index + 1).padStart(2, '0')}</span>
                      <a
                        href={`#${slugify(section.heading)}`}
                        className="flex min-h-11 items-center text-muted transition hover:text-ink dark:text-white/50 dark:hover:text-paper"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg bg-ink p-5 text-paper dark:border dark:border-white/10">
                <p className="eyebrow text-paper/45">Need a personal plan?</p>
                <p className="mt-2 font-display text-xl font-semibold tracking-tight">Talk to the store.</p>
                <p className="mt-2 text-[11px] leading-relaxed text-paper/50">
                  Share your weight, goal and routine. We will suggest a sensible starting point — free.
                </p>
                <a
                  href={whatsappLink(`Hi Shri Ram Nutrition! I read "${post.title}" and would like a free diet consultation.`)}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({ variant: 'gold', size: 'sm', fullWidth: true, className: 'mt-4' })}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                </a>
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="mt-2 flex min-h-11 items-center justify-center text-[10px] font-semibold text-paper/45 transition hover:text-gold"
                >
                  Or call {SITE.phoneDisplay}
                </a>
              </div>

              <div className="rounded-lg border border-line bg-soft/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted dark:text-white/35">Quick links</p>
                <div className="mt-3 space-y-2">
                  {[
                    { label: 'Weight gain essentials', to: '/shop?goal=gain' },
                    { label: 'Fat loss essentials', to: '/shop?goal=loss' },
                    { label: 'Shipping & returns', to: '/shipping-returns' },
                  ].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="flex min-h-11 items-center justify-between gap-2 text-[11px] font-semibold text-muted transition hover:text-ink dark:text-white/50 dark:hover:text-paper"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 text-gold" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-soft/40 py-10 dark:border-white/10 dark:bg-white/[0.025] sm:py-14">
          <div className="container-wide">
            <SectionHeader
              eyebrow="Keep reading"
              title="More from the journal"
              action={
                <Link to="/diet-plans" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                  All guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="group flex flex-col overflow-hidden rounded-lg border border-line bg-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift dark:border-white/10 dark:bg-ink"
                >
                  <Link to={`/diet-plans/${item.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-soft dark:bg-white/5">
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                    <span className="absolute left-3 top-3">
                      <Badge variant="soft" className="bg-paper/90 dark:bg-ink/85">{item.category}</Badge>
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.1em] text-muted dark:text-white/35">
                      <span>{formatDate(item.date)}</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold leading-snug">
                      <Link to={`/diet-plans/${item.slug}`} className="transition hover:text-muted dark:hover:text-white/70">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted dark:text-white/50">{item.excerpt}</p>
                    <Link
                      to={`/diet-plans/${item.slug}`}
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-[11px] font-semibold"
                    >
                      Read article <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
