'use client'

import Link from 'next/link'
import { useState } from 'react'
import clsx from 'clsx'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'

import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'
import { WhatsApp } from '@/components/ui/Icon'
import { navigation, whatsappLink } from '@/lib/site'

export function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(latest > 24)
    setHidden(latest > 400 && latest > previous && !open)
  })

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
    >
      <Container
        className={clsx(
          'rounded-2xl transition-[background-color,box-shadow,backdrop-filter] duration-500',
          scrolled || open
            ? 'bg-ink-950/75 shadow-2xl shadow-black/20 ring-1 ring-white/10 backdrop-blur-xl'
            : 'bg-transparent',
        )}
      >
        <nav
          aria-label="Principal"
          className="flex h-16 items-center justify-between gap-6"
        >
          <Link href="/" aria-label="Maia Advocacia, página inicial">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <Button href={whatsappLink()} external>
                <WhatsApp className="h-4 w-4" />
                Falar com advogado
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white ring-1 ring-white/15 lg:hidden"
            >
              <span
                className={clsx(
                  'absolute h-px w-4 bg-current transition duration-300',
                  open ? 'rotate-45' : '-translate-y-1',
                )}
              />
              <span
                className={clsx(
                  'absolute h-px w-4 bg-current transition duration-300',
                  open ? '-rotate-45' : 'translate-y-1',
                )}
              />
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="menu-mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="flex flex-col gap-1 border-t border-white/10 py-4">
                {navigation.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-3 text-lg text-white/80 hover:bg-white/5"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
                <li className="pt-3">
                  <Button
                    href={whatsappLink()}
                    external
                    size="lg"
                    className="w-full"
                  >
                    <WhatsApp className="h-5 w-5" />
                    Falar com advogado
                  </Button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </motion.header>
  )
}
