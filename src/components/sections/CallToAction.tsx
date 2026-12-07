import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { WhatsApp } from '@/components/ui/Icon'
import { whatsappLink } from '@/lib/site'

export function CallToAction({
  title = 'Descubra quanto a sua empresa pode economizar, dentro da lei.',
  description = 'Converse com o Dr. Jorge Maia, entenda as oportunidades do seu caso e receba uma proposta clara, sem compromisso.',
}: {
  title?: string
  description?: string
}) {
  return (
    <section aria-label="Fale com a Maia Advocacia" className="px-3 py-24 sm:py-32">
      <Reveal>
        <Container className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink-950 px-6 py-20 text-center sm:px-16 sm:py-28">
          <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div
            aria-hidden
            className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-gold-500/25 blur-3xl"
          />
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">{description}</p>
          <div className="mt-10 flex justify-center">
            <Button href={whatsappLink()} external size="lg">
              <WhatsApp className="h-5 w-5" />
              Falar com um advogado agora
            </Button>
          </div>
          <p className="mt-5 text-xs text-white/40">
            Atendimento online para empresas de todo o Brasil · Sigilo profissional garantido
          </p>
        </Container>
      </Reveal>
    </section>
  )
}
