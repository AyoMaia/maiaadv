'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

import { Container } from '@/components/ui/Container'
import { Accent, SectionHeading } from '@/components/ui/SectionHeading'

const steps = [
  {
    title: 'Conversa inicial',
    description:
      'Pelo WhatsApp ou por videochamada, você explica o momento da empresa e tira dúvidas diretamente com o advogado, sem compromisso.',
  },
  {
    title: 'Análise dos documentos',
    description:
      'Com autorização, recebemos SPEDs, notas fiscais e guias dos últimos 5 anos, de forma digital e sigilosa, em contato com o seu contador.',
  },
  {
    title: 'Estratégia e proposta',
    description:
      'Você recebe um relatório em linguagem simples, com oportunidades, riscos e caminhos possíveis, e uma proposta de honorários por escrito.',
  },
  {
    title: 'Execução e acompanhamento',
    description:
      'Protocolamos pedidos, defesas e ações. Você acompanha cada etapa e sabe exatamente em que pé está o seu caso.',
  },
]

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 60%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="relative overflow-hidden bg-ink-950 py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="absolute top-0 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl"
      />
      <Container className="relative grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="como-funciona-title"
            tone="dark"
            eyebrow="Como funciona"
            title={
              <>
                Simples para você, <Accent tone="dark">rigoroso</Accent> nos
                bastidores.
              </>
            }
            description="Um processo transparente, 100% online, pensado para o empresário que não tem tempo a perder. Você fala com quem cuida do seu caso, do primeiro contato ao resultado final."
          />
        </div>

        <div ref={ref} className="relative pl-14">
          <div aria-hidden className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-white/10" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top bg-gradient-to-b from-gold-300 to-gold-600"
          />
          <ol className="space-y-12">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative"
            >
              <span className="absolute top-0 -left-14 flex h-9 w-9 items-center justify-center rounded-full bg-ink-800 text-sm font-semibold text-gold-400 ring-1 ring-gold-400/40">
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/60">
                {step.description}
              </p>
            </motion.li>
          ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
