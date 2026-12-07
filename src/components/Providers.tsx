'use client'

import { MotionConfig } from 'framer-motion'

/** Respeita a preferência "reduzir movimento" do sistema operacional. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
