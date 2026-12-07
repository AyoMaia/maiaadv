import { Container } from '@/components/ui/Container'
import { Accent, SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

const problems = [
  {
    title: 'Regime tributário errado',
    description:
      'A opção entre Simples, Presumido e Real foi feita anos atrás e nunca revisada. A empresa cresceu, mas continua pagando como antes.',
  },
  {
    title: 'Créditos esquecidos',
    description:
      'PIS, COFINS, ICMS e IPI pagos em duplicidade ou sobre bases indevidas. O prazo para recuperar é de 5 anos, e corre todo mês.',
  },
  {
    title: 'Notificação do Fisco',
    description:
      'Um auto de infração, uma execução fiscal ou um bloqueio de conta. Os prazos de defesa são curtos e cada decisão conta.',
  },
  {
    title: 'Reforma tributária',
    description:
      'IBS e CBS já estão em transição. Preços, contratos e margens precisam ser revistos antes que o impacto chegue ao caixa.',
  },
]

export function Problems() {
  return (
    <section aria-labelledby="problemas-title" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              id="problemas-title"
              eyebrow="O problema"
              title={
                <>
                  O sistema tributário brasileiro <Accent>não perdoa</Accent> quem
                  não revisa.
                </>
              }
              description="O Brasil tem uma das legislações tributárias mais complexas do mundo. Sem acompanhamento jurídico, é comum a empresa pagar a mais sem perceber, ou descobrir um passivo tarde demais."
            />
          </div>

          <Stagger as="ol" className="grid gap-4 sm:grid-cols-2">
            {problems.map((problem, index) => (
              <StaggerItem
                as="li"
                key={problem.title}
                className="group rounded-3xl bg-white p-7 ring-1 ring-ink-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/5"
              >
                <span className="font-serif text-4xl text-gold-600 italic">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-ink-900">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {problem.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  )
}
