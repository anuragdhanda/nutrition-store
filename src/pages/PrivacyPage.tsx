import { Mail, MessageCircle, ShieldCheck } from 'lucide-react'
import { buttonStyles } from '@/components/ui/Button'
import { PageIntro } from '@/components/ui/PageIntro'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SITE } from '@/data/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { whatsappLink } from '@/lib/whatsapp'

const SECTIONS = [
  {
    title: 'Information we collect',
    body: [
      'When you place an order or contact us, we may collect your name, phone number, delivery address, email address (if provided), and order details.',
      'If you message us on WhatsApp or call us, we’ll receive the information you share during that conversation (such as your goals, product preferences, or order questions).',
    ],
  },
  {
    title: 'How we use your information',
    body: [
      'To confirm and deliver orders, share updates, handle returns/replacements, and provide customer support.',
      'To recommend products or diet guidance when you ask for it. We aim to keep recommendations practical and relevant to your goal.',
      'To improve our store experience and service quality.',
    ],
  },
  {
    title: 'Payments',
    body: [
      'Depending on the checkout option you choose, payments may be handled via cash on delivery or through a payment provider. We do not store your card/UPI PIN details on this website.',
      'For invoices and order records, we may keep basic transaction references needed for support and accounting.',
    ],
  },
  {
    title: 'Sharing of information',
    body: [
      'We do not sell your personal information.',
      'We may share only the necessary details with delivery partners (name, phone, address) to ship your order, or with service providers who help us operate the store.',
      'We may disclose information if required by law.',
    ],
  },
  {
    title: 'Cookies & local storage',
    body: [
      'This website may use local storage/cookies to remember things like your cart, wishlist, theme preference, and login/session state on your device.',
      'This storefront is a front-end prototype: account, cart, wishlist and mock order data stay in your browser and are not sent to a server by this version.',
      'You can clear this data from your browser settings at any time. Clearing it may remove saved cart/wishlist items on that device.',
    ],
  },
  {
    title: 'Data safety & retention',
    body: [
      'We take reasonable steps to protect your information, but no online system is 100% secure.',
      'We keep order and support information for as long as needed to provide service, handle disputes/returns, and meet legal or accounting requirements.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask us to update or correct your contact/order details by reaching out on WhatsApp or email.',
      'You can opt out of promotional messages at any time by telling us on WhatsApp.',
    ],
  },
]

export function PrivacyPage() {
  useDocumentTitle(
    'Privacy policy',
    'How Shri Ram Nutrition collects, uses, and protects your information when you shop or contact us.',
  )

  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title={
          <>
            Privacy
            <br />
            policy.
          </>
        }
        description="We keep it simple: we collect only what we need to serve your order and support you properly."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy policy' }]}
        actions={
          <a
            href={whatsappLink('Hi Shri Ram Nutrition! I have a question about your privacy policy.')}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({ size: 'sm' })}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask a question
          </a>
        }
      />

      <section className="container-wide py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
          <div className="min-w-0 space-y-10">
            <div className="rounded-lg border border-line bg-soft/50 p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper text-ink dark:bg-white/10 dark:text-paper">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink dark:text-paper">Our promise</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted dark:text-white/55">
                    Your personal details are used to fulfill orders and support you. We don’t sell your data.
                  </p>
                  <p className="mt-3 text-[11px] text-muted dark:text-white/40">Last updated: December 2026</p>
                </div>
              </div>
            </div>

            {SECTIONS.map((section) => (
              <div key={section.title}>
                <SectionHeader title={section.title} />
                <div className="mt-5 space-y-3">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-relaxed text-muted dark:text-white/60">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="min-w-0">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="rounded-lg bg-ink p-5 text-paper dark:border dark:border-white/10">
                <p className="eyebrow text-paper/45">Contact</p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">Questions about privacy?</h2>
                <p className="mt-2 text-[11px] leading-relaxed text-paper/50">
                  Reach out and we’ll help with any data or order-related request.
                </p>
                <div className="mt-4 space-y-2">
                  <a
                    href={whatsappLink('Hi Shri Ram Nutrition! I have a privacy-related question.')}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles({ variant: 'gold', size: 'sm', fullWidth: true })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                  </a>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-paper/20 px-3 text-xs font-semibold text-paper transition hover:bg-paper/10"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" /> {SITE.email}
                  </a>
                </div>
                <p className="mt-4 text-[10px] leading-relaxed text-paper/35">
                  {SITE.name}
                  <br />
                  {SITE.address.full}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
