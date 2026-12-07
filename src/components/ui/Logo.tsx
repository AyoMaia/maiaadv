import Image from 'next/image'
import clsx from 'clsx'
import mark from '@/images/logos/logo-mark.png'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx('inline-flex items-center gap-3', className)}>
      <Image src={mark} alt="" priority className="h-7 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl tracking-[0.2em] text-white">
          MAIA
        </span>
        <span className="mt-1 text-[0.6rem] font-medium tracking-[0.35em] text-gold-400">
          ADVOCACIA
        </span>
      </span>
      <span className="sr-only">Maia Advocacia</span>
    </span>
  )
}
