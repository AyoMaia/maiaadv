import clsx from 'clsx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  id,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  id?: string
}) {
  const dark = tone === 'dark'
  return (
    <Reveal
      className={clsx(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
      )}
    >
      <p
        className={clsx(
          'inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase',
          dark ? 'text-gold-400' : 'text-gold-700',
        )}
      >
        <span className="h-px w-6 bg-current" aria-hidden />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={clsx(
          'mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl',
          dark ? 'text-white' : 'text-ink-900',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            'mt-5 text-lg leading-relaxed text-pretty',
            dark ? 'text-white/60' : 'text-ink-600',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

export function Accent({
  children,
  tone = 'light',
}: {
  children: React.ReactNode
  tone?: 'light' | 'dark'
}) {
  return (
    <span
      className={clsx(
        'font-serif font-normal italic',
        tone === 'dark' ? 'text-gold-400' : 'text-gold-600',
      )}
    >
      {children}
    </span>
  )
}
