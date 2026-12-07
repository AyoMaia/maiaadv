import Link from 'next/link'
import clsx from 'clsx'

const variants = {
  gold: 'bg-gold-400 text-ink-950 hover:bg-gold-300 shadow-[0_8px_30px_-8px] shadow-gold-500/50',
  dark: 'bg-ink-900 text-white hover:bg-ink-700',
  light: 'bg-white text-ink-900 ring-1 ring-ink-900/10 hover:ring-ink-900/25',
  ghost: 'text-white ring-1 ring-white/20 hover:bg-white/5 hover:ring-white/40',
} as const

type ButtonProps = {
  variant?: keyof typeof variants
  size?: 'md' | 'lg'
  external?: boolean
} & React.ComponentPropsWithoutRef<typeof Link>

export function Button({
  variant = 'gold',
  size = 'md',
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      className={clsx(
        'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-300 active:scale-[0.98]',
        size === 'md' ? 'px-5 py-2.5 text-sm' : 'px-7 py-3.5 text-base',
        variants[variant],
        className,
      )}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </Link>
  )
}
