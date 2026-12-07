'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

import background from '@/images/background-hero.jpg'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Check, WhatsApp } from '@/components/ui/Icon'
import { whatsappLink } from '@/lib/site'

const ease = [0.21, 0.47, 0.32, 0.98] as const

const headline = ['Sua', 'empresa', 'pode', 'estar', 'pagando']
const accent = ['mais', 'imposto']
const tail = ['do', 'que', 'deveria.']

const checklist = [
  'Regime tributário revisado',
  'Créditos de PIS e COFINS mapeados',
  'ICMS-ST pago em duplicidade identificado',
  'Riscos de autuação avaliados',
]

function Word({ children, index }: { children: string; index: number }) {
  return (
    <span className="inline-block overflow-hidden pb-1 align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.15 + index * 0.06 }}
      >
        {children}
      </motion.span>
      &nbsp;
    </span>
  )
}

function DiagnosisCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1, ease, delay: 0.6 }}
      className="relative mx-auto w-full max-w-md"
    >
      <div
        aria-hidden
        className="absolute -inset-10 rounded-full bg-gold-500/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/15 backdrop-blur-xl sm:p-8"
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-white">Diagnóstico tributário</p>
          <span className="rounded-full bg-gold-400/15 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wider text-gold-300 uppercase">
            Ilustrativo
          </span>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-xs text-white/50">
            <span>Análise dos últimos 5 anos</span>
            <span>100%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold-300"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.2, ease: 'easeInOut', delay: 1 }}
            />
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {checklist.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease, delay: 1.3 + i * 0.35 }}
              className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white/80 ring-1 ring-white/5"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400 text-ink-950">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              {item}
            </motion.li>
          ))}
        </ul>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-6 border-t border-white/10 pt-5 text-sm text-white/60"
        >
          Próximo passo: <span className="text-white">plano de recuperação e economia legal.</span>
        </motion.p>
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2])

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink-950 pt-32 pb-20 sm:pt-40 lg:pb-32"
    >
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        <Image
          src={background}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-right opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
      </motion.div>
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />

      <Container className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-xs text-white/70 ring-1 ring-white/10"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
            </span>
            Advocacia tributária para empresas · Atendimento em todo o Brasil
          </motion.p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {headline.map((w, i) => (
              <Word key={w} index={i}>
                {w}
              </Word>
            ))}
            {accent.map((w, i) => (
              <span key={w} className="font-serif font-normal text-gold-400 italic">
                <Word index={headline.length + i}>{w}</Word>
              </span>
            ))}
            {tail.map((w, i) => (
              <Word key={w} index={headline.length + accent.length + i}>
                {w}
              </Word>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/65"
          >
            A Maia Advocacia identifica tributos pagos indevidamente, recupera
            créditos dos últimos 5 anos e defende sua empresa diante do Fisco.
            Tudo com estratégia jurídica, linguagem clara e atendimento direto
            com o advogado.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button href={whatsappLink()} external size="lg">
              <WhatsApp className="h-5 w-5" />
              Falar com um advogado
            </Button>
            <Button href="/#servicos" variant="ghost" size="lg">
              Conhecer os serviços
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            {[
              ['+15 anos', 'de experiência'],
              ['5 anos', 'de créditos recuperáveis'],
              ['100%', 'online e seguro'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-xl font-semibold text-white sm:text-2xl">{value}</dd>
                <dd className="mt-1 text-xs text-white/50 sm:text-sm">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <DiagnosisCard />
      </Container>
    </section>
  )
}
