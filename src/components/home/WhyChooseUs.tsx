import { BadgeCheck, Banknote, MessagesSquare, Truck, UserRoundCheck } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'

const features = [
  {
    icon: BadgeCheck,
    title: '100% authentic',
    description: 'Sourced through authorised channels, with batch and expiry checks before dispatch.',
  },
  {
    icon: UserRoundCheck,
    title: 'Expert guidance',
    description: 'Real conversations about training, food and budget — not just what is on the shelf.',
  },
  {
    icon: Truck,
    title: 'All India delivery',
    description: 'Carefully packed and shipped to serviceable pincodes across the country.',
  },
  {
    icon: Banknote,
    title: 'COD available',
    description: 'Pay at your doorstep on most pincodes. UPI and cards are also accepted.',
  },
  {
    icon: MessagesSquare,
    title: 'Free diet consultation',
    description: 'A basic plan and follow-up guidance with every order, free of charge.',
  },
]

/** Trust builders for a local store competing with large marketplaces. */
export function WhyChooseUs() {
  return (
    <section className="section-space">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Why Shri Ram Nutrition"
          title="The store behind the results."
          description="Supplements are easy to sell. Trust is not. Here is what you can expect every time you walk in or order online."
        />

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-5">
          {features.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className={`group flex flex-col rounded-md border border-line bg-paper p-4 transition-all duration-300 hover:border-ink hover:shadow-lift dark:border-white/10 dark:bg-ink dark:hover:border-gold sm:p-5 ${
                index === features.length - 1 ? 'col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-soft text-ink transition-colors group-hover:bg-ink group-hover:text-gold dark:bg-white/10 dark:text-paper dark:group-hover:bg-gold dark:group-hover:text-ink">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="font-display text-[10px] tracking-[0.16em] text-muted dark:text-white/35">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-[11px] leading-relaxed text-muted dark:text-white/55 sm:text-xs">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
