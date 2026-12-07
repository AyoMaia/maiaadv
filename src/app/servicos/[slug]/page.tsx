import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Header } from '@/components/sections/Header'
import { Footer } from '@/components/sections/Footer'
import { CallToAction } from '@/components/sections/CallToAction'
import { FaqList } from '@/components/sections/Faq'
import { JsonLd } from '@/components/JsonLd'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { ArrowRight, ArrowUpRight, Check, ServiceIcon, WhatsApp } from '@/components/ui/Icon'
import { getService, services } from '@/lib/services'
import { siteConfig, whatsappLink } from '@/lib/site'
import { graph, serviceSchema } from '@/lib/schema'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  const path = `/servicos/${service.slug}`
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title: `${service.seoTitle} | ${siteConfig.name}`,
      description: service.seoDescription,
      locale: siteConfig.locale,
      siteName: siteConfig.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: service.seoTitle,
      description: service.seoDescription,
    },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3)
  const whatsapp = whatsappLink(
    `Olá! Vim pelo site e gostaria de saber mais sobre ${service.title.toLowerCase()}.`,
  )

  return (
    <>
      <JsonLd data={graph(serviceSchema(service))} />
      <Header />
      <main id="conteudo">
        <section className="relative isolate overflow-hidden bg-ink-950 pt-36 pb-20 sm:pt-44 sm:pb-28">
          <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
          <div aria-hidden className="absolute -top-20 right-0 -z-10 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />
          <Container>
            <Reveal>
              <nav aria-label="Trilha de navegação" className="text-sm text-white/50">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="hover:text-white">Início</Link></li>
                  <li aria-hidden>/</li>
                  <li><Link href="/#servicos" className="hover:text-white">Serviços</Link></li>
                  <li aria-hidden>/</li>
                  <li aria-current="page" className="text-white/80">{service.title}</li>
                </ol>
              </nav>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 max-w-3xl">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-400 text-ink-950">
                <ServiceIcon name={service.icon} className="h-7 w-7" />
              </span>
              <h1 className="mt-8 text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-6 text-xl leading-relaxed text-white/65">{service.short}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href={whatsapp} external size="lg">
                  <WhatsApp className="h-5 w-5" />
                  Falar sobre o meu caso
                </Button>
                <Button href="/#como-funciona" variant="ghost" size="lg">
                  Como funciona
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Button>
              </div>
            </Reveal>
          </Container>
        </section>

        <Container className="py-20 sm:py-28">
          <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
            <article className="space-y-16">
              <Reveal>
                <h2 className="text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">
                  Em resumo
                </h2>
                <p className="mt-4 text-2xl leading-relaxed font-medium text-ink-900 text-pretty">
                  {service.summary}
                </p>
              </Reveal>

              <Reveal>
                <h2 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
                  O que está incluído
                </h2>
                <Stagger as="ul" className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <StaggerItem as="li" key={item} className="flex gap-3 rounded-2xl bg-white p-5 text-ink-700 ring-1 ring-ink-900/5">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                      {item}
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>

              <Reveal>
                <h2 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
                  Como trabalhamos
                </h2>
                <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                  {service.steps.map((step, index) => (
                    <li key={step.title} className="rounded-2xl border border-ink-900/10 p-6">
                      <span className="font-serif text-3xl text-gold-600 italic">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-4 font-semibold text-ink-900">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal>
                <h2 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
                  Perguntas sobre {service.title.toLowerCase()}
                </h2>
                <div className="mt-6">
                  <FaqList items={service.faqs} />
                </div>
              </Reveal>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <Reveal className="rounded-3xl bg-white p-8 ring-1 ring-ink-900/5">
                <h2 className="text-lg font-semibold text-ink-900">Para quem é</h2>
                <ul className="mt-5 space-y-4">
                  {service.audience.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="rounded-3xl bg-ink-950 p-8 text-white">
                <p className="text-lg font-semibold">Fale direto com o Dr. {siteConfig.lawyer.name}</p>
                <p className="mt-2 text-sm text-white/60">
                  Explique a sua situação e receba uma orientação inicial, sem compromisso.
                </p>
                <Button href={whatsapp} external className="mt-6 w-full">
                  <WhatsApp className="h-4 w-4" />
                  Chamar no WhatsApp
                </Button>
              </Reveal>
            </aside>
          </div>
        </Container>

        <section aria-labelledby="outros-servicos" className="bg-paper-200/60 py-20">
          <Container>
            <h2 id="outros-servicos" className="text-2xl font-semibold tracking-tight text-ink-900">
              Outros serviços
            </h2>
            <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
              {others.map((other) => (
                <StaggerItem key={other.slug}>
                  <Link
                    href={`/servicos/${other.slug}`}
                    className="group flex h-full items-start gap-4 rounded-3xl bg-white p-6 ring-1 ring-ink-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/5"
                  >
                    <ServiceIcon name={other.icon} className="h-6 w-6 shrink-0 text-gold-600" />
                    <span className="flex-1">
                      <span className="block font-semibold text-ink-900">{other.title}</span>
                      <span className="mt-1 block text-sm text-ink-600">{other.short}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-900 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
