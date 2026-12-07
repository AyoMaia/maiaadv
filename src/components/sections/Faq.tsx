'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

import { Plus } from '@/components/ui/Icon'
import type { Faq as FaqItem } from '@/lib/site'

export function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10">
      {items.map((faq, index) => {
        const isOpen = open === index
        const id = `faq-${index}`
        return (
          <li key={faq.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium text-ink-900 transition hover:text-gold-700"
              >
                {faq.question}
                <span
                  className={clsx(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1 transition duration-300',
                    isOpen
                      ? 'rotate-45 bg-ink-900 text-white ring-ink-900'
                      : 'ring-ink-900/15',
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            {/* A resposta fica sempre no HTML (para SEO); só a altura é animada. */}
            <motion.div
                id={id}
                initial={false}
                animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="overflow-hidden"
                aria-hidden={!isOpen}
              >
                <p className="max-w-3xl pb-6 leading-relaxed text-ink-600">
                  {faq.answer}
                </p>
              </motion.div>
          </li>
        )
      })}
    </ul>
  )
}
