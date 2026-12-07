import Image from 'next/image'

import jorge from '@/images/avatars/jorge-maia.jpg'
import { Container } from '@/components/ui/Container'
import { Accent, SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { Counter } from '@/components/ui/Counter'
import { Check } from '@/components/ui/Icon'
import { siteConfig } from '@/lib/site'

const values = [
  'Atendimento direto com o advogado, sem intermediários',
  'Transparência em cada etapa e honorários por escrito',
  'Tecnologia para cruzar dados fiscais com precisão',
  'Atuação ética e em estrita conformidade com a lei',
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal className="relative">
            <div
              aria-hidden
              className="absolute -inset-4 rotate-[-3deg] rounded-[2.5rem] bg-gradient-to-br from-gold-300/50 to-gold-600/20"
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-950">
              <Image
                src={jorge}
                alt="Dr. Jorge Maia, advogado tributarista e fundador da Maia Advocacia"
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent p-6 pt-20">
                <p className="text-lg font-semibold text-white">
                  Dr. {siteConfig.lawyer.name}
                </p>
                <p className="text-sm text-gold-300">
                  {siteConfig.lawyer.title}
                  {siteConfig.lawyer.oab && ` · ${siteConfig.lawyer.oab}`}
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              id="sobre-title"
              eyebrow="Quem está por trás"
              title={
                <>
                  Conheça o Dr. <Accent>Jorge Maia</Accent>.
                </>
              }
            />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-lg leading-relaxed text-ink-600">
              <p>
                Jorge Maia é advogado tributarista e fundador da Maia Advocacia.
                Há mais de 15 anos dedica a carreira a um objetivo claro: fazer
                com que empresas paguem apenas o tributo que a lei exige e
                recuperem aquilo a que têm direito.
              </p>
              <p>
                Com mais de 50 cursos e certificações em Direito Tributário,
                une atualização técnica constante a uma visão prática da rotina
                do empresário. Entusiasta da tecnologia, utiliza ferramentas de
                análise de dados para examinar milhares de documentos fiscais
                com agilidade, sem abrir mão do atendimento próximo e
                personalizado.
              </p>
            </Reveal>

            <Stagger as="ul" className="mt-8 grid gap-3 sm:grid-cols-2">
              {values.map((value) => (
                <StaggerItem
                  as="li"
                  key={value}
                  className="flex gap-3 text-sm text-ink-700"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  {value}
                </StaggerItem>
              ))}
            </Stagger>

            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-ink-900/10 pt-8">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-xs text-ink-600 sm:text-sm">
                    {stat.label}
                  </dt>
                  <dd className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                    <Counter value={stat.value} prefix={stat.prefix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}
