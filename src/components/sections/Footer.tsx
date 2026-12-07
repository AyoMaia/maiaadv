import Link from 'next/link'

import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { Mail, WhatsApp } from '@/components/ui/Icon'
import { navigation, siteConfig, whatsappLink } from '@/lib/site'
import { services } from '@/lib/services'

export function Footer() {
  const { address } = siteConfig
  const fullAddress = address.city
    ? [address.street, address.city, address.region].filter(Boolean).join(', ')
    : ''


  return (
    <footer className="bg-ink-950 text-white/60">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="Maia Advocacia, página inicial">
            <Logo />
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Advocacia tributária para empresas. Diagnóstico, planejamento,
            recuperação de créditos e defesa diante do Fisco.
          </p>
        </div>

        <nav aria-label="Serviços">
          <h2 className="text-sm font-semibold text-white">Serviços</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/servicos/${service.slug}`} className="transition hover:text-gold-400">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Institucional">
          <h2 className="text-sm font-semibold text-white">Escritório</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-gold-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Contato</h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition hover:text-gold-400"
            >
              <WhatsApp className="h-4 w-4" />
              {siteConfig.phone}
            </a>
            {siteConfig.email && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 break-all transition hover:text-gold-400"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {siteConfig.email}
              </a>
            )}
            {fullAddress && <p>{fullAddress}</p>}
            <p>Atendimento online em todo o Brasil</p>
          </address>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-8 text-xs sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.legalName}
          {siteConfig.lawyer.oab && ` · Dr. ${siteConfig.lawyer.name} · ${siteConfig.lawyer.oab}`}.
          {' '}Conteúdo informativo, em conformidade com o Provimento 205/2021 da OAB.
        </p>
        <p>Desenvolvido por {siteConfig.developer.name}</p>
      </Container>
    </footer>
  )
}
