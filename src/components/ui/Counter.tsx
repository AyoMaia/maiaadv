'use client'

import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

export function Counter({
  value,
  prefix = '',
  duration = 2,
}: {
  value: number
  prefix?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    if (reduce) {
      node.textContent = `${prefix}${value}`
      return
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = `${prefix}${Math.round(latest)}`
      },
    })
    return () => controls.stop()
  }, [inView, value, prefix, duration, reduce])

  // O valor final já vem no HTML (bom para SEO e para quem não roda JS).
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
    </span>
  )
}
