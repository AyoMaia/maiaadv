import Link from 'next/link'

import { Container } from '@/components/ui/Container'
import { Accent, SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'
import { ArrowUpRight, ServiceIcon } from '@/components/ui/Icon'
import { services } from '@/lib/services'

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="bg-paper-200/60 py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços"
          title={
            <>
              Advocacia tributária completa, do <Accent>diagnóstico</Accent> à
              defesa.
            </>
          }
          description="Atuamos de forma preventiva, para a empresa pagar apenas o que a lei exige, e contenciosa, quando é preciso enfrentar o Fisco. Cada serviço começa com uma conversa direta com o advogado."
        />

        <Stagger className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <Link
                href={`/servicos/${service.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-ink-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink-900/10"
              >
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gold-400/0 blur-3xl transition duration-700 group-hover:bg-gold-400/30"
                />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-400 transition duration-500 group-hover:rotate-[-6deg] group-hover:bg-gold-400 group-hover:text-ink-950">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-8 text-xl font-semibold text-ink-900">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">
                  {service.short}
                </p>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink-900">
                  Saiba mais
                  <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
