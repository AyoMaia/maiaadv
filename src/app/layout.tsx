import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif } from 'next/font/google'
import clsx from 'clsx'

import './globals.css'
import { Providers } from '@/components/Providers'
import { JsonLd } from '@/components/JsonLd'
import { siteConfig } from '@/lib/site'
import { graph, organizationSchema, personSchema, websiteSchema } from '@/lib/schema'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif-display',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'advogado tributarista',
    'advocacia tributária',
    'escritório de advocacia tributária',
    'direito tributário para empresas',
    'recuperação de créditos tributários',
    'planejamento tributário',
    'diagnóstico tributário',
    'execução fiscal',
    'auto de infração',
    'reforma tributária',
    'Jorge Maia advogado',
    'Maia Advocacia',
  ],
  authors: [{ name: `Dr. ${siteConfig.lawyer.name}`, url: `${siteConfig.url}/#sobre` }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: 'legal',
  alternates: { canonical: '/' },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
}

export const viewport: Viewport = {
  themeColor: '#08090b',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={clsx(inter.variable, serif.variable)}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Pular para o conteúdo
        </a>
        <JsonLd data={graph(organizationSchema(), personSchema(), websiteSchema())} />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
