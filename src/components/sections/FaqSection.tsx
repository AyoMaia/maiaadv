import { Container } from '@/components/ui/Container'
import { Accent, SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { WhatsApp } from '@/components/ui/Icon'
import { FaqList } from './Faq'
import { faqs, whatsappLink } from '@/lib/site'

export function FaqSection() {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-title"
      className="bg-paper-200/60 py-24 sm:py-32"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="duvidas-title"
            eyebrow="Dúvidas frequentes"
            title={
              <>
                Perguntas que todo empresário <Accent>deveria</Accent> fazer.
              </>
            }
            description="Respostas diretas sobre impostos, créditos e defesa tributária. Não encontrou a sua? Pergunte ao advogado."
          />
          <Reveal delay={0.2} className="mt-8">
            <Button href={whatsappLink('Olá! Tenho uma dúvida tributária.')} external variant="dark">
              <WhatsApp className="h-4 w-4" />
              Enviar minha pergunta
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <FaqList items={faqs} />
        </Reveal>
      </Container>
    </section>
  )
}
