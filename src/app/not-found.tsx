import type { Metadata } from 'next'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'

export const metadata: Metadata = {
  title: 'Página não encontrada',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-ink-950 px-6 text-center">
      <Logo />
      <p className="mt-16 font-serif text-7xl text-gold-400 italic">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-white">Página não encontrada</h1>
      <p className="mt-3 max-w-sm text-white/60">
        O endereço que você procurou não existe ou foi movido.
      </p>
      <Button href="/" className="mt-10">
        Voltar para o início
      </Button>
    </main>
  )
}
