import { taxes } from '@/lib/site'

export function TaxMarquee() {
  const items = [...taxes, ...taxes]
  return (
    <section
      aria-label="Tributos com que trabalhamos"
      className="group relative overflow-hidden border-y border-white/5 bg-ink-950 py-6"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <ul className="animate-marquee flex w-max items-center gap-10 group-hover:[animation-play-state:paused]">
        {items.map((tax, i) => (
          <li
            key={`${tax}-${i}`}
            aria-hidden={i >= taxes.length}
            className="flex items-center gap-10 text-sm font-medium tracking-wide whitespace-nowrap text-white/45"
          >
            {tax}
            <span className="h-1 w-1 rounded-full bg-gold-500/60" />
          </li>
        ))}
      </ul>
    </section>
  )
}
