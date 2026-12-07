import { siteConfig, type Faq } from './site'
import { services, type Service } from './services'

const url = siteConfig.url
export const ORG_ID = `${url}/#organizacao`
export const PERSON_ID = `${url}/#jorge-maia`
export const WEBSITE_ID = `${url}/#website`

function postalAddress() {
  const a = siteConfig.address
  return {
    '@type': 'PostalAddress',
    ...(a.street ? { streetAddress: a.street } : {}),
    ...(a.city ? { addressLocality: a.city } : {}),
    addressRegion: a.region,
    ...(a.postalCode ? { postalCode: a.postalCode } : {}),
    addressCountry: a.country,
  }
}

export function organizationSchema() {
  return {
    '@type': ['LegalService', 'ProfessionalService'],
    '@id': ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url,
    logo: `${url}/icon.png`,
    image: `${url}/opengraph-image`,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    address: postalAddress(),
    areaServed: { '@type': 'Country', name: siteConfig.areaServed },
    availableLanguage: 'pt-BR',
    priceRange: '$$',
    founder: { '@id': PERSON_ID },
    employee: { '@id': PERSON_ID },
    knowsAbout: [
      'Direito Tributário',
      'Planejamento tributário',
      'Recuperação de créditos tributários',
      'Execução fiscal',
      'Reforma tributária',
      'PIS e COFINS',
      'ICMS',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
      availableLanguage: 'Portuguese',
      areaServed: 'BR',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de advocacia tributária',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          url: `${url}/servicos/${service.slug}`,
        },
      })),
    },
  }
}

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteConfig.lawyer.name,
    honorificPrefix: 'Dr.',
    jobTitle: siteConfig.lawyer.title,
    worksFor: { '@id': ORG_ID },
    image: `${url}/jorge-maia.jpg`,
    url: `${url}/#sobre`,
    knowsAbout: ['Direito Tributário', 'Planejamento tributário', 'Contencioso tributário'],
    ...(siteConfig.lawyer.oab
      ? {
          hasCredential: {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Inscrição na Ordem dos Advogados do Brasil',
            name: siteConfig.lawyer.oab,
          },
        }
      : {}),
  }
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url,
    name: siteConfig.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': ORG_ID },
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function serviceSchema(service: Service) {
  const pageUrl = `${url}/servicos/${service.slug}`
  return [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#servico`,
      name: service.title,
      serviceType: service.title,
      description: service.summary,
      url: pageUrl,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: siteConfig.areaServed },
      audience: { '@type': 'BusinessAudience', name: 'Empresas' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: url },
        { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${url}/#servicos` },
        { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl },
      ],
    },
    faqSchema(service.faqs),
  ]
}

export function graph(...nodes: unknown[]) {
  return { '@context': 'https://schema.org', '@graph': nodes.flat() }
}
