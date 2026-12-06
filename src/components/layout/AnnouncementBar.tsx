import { ANNOUNCEMENTS } from '@/data/site'

/** Slim trust strip above the sticky storefront header. */
export function AnnouncementBar() {
  return (
    <div className="bg-ink text-paper">
      <div className="container-wide flex h-8 items-center justify-center overflow-hidden">
        <ul className="flex items-center gap-2.5 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.12em] text-paper/85 sm:gap-5 sm:text-[10px]">
          {ANNOUNCEMENTS.map((item, index) => (
            <li
              key={item}
              className={index === ANNOUNCEMENTS.length - 1 ? 'hidden sm:flex sm:items-center sm:gap-5' : 'flex items-center gap-2.5 sm:gap-5'}
            >
              {index > 0 && <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />}
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
