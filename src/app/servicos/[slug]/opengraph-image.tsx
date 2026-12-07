import { ogSize, renderOgImage } from '@/lib/og'
import { getService, services } from '@/lib/services'

export const alt = 'Serviço de advocacia tributária da Maia Advocacia'
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  return renderOgImage({
    eyebrow: 'Maia Advocacia',
    title: service?.title ?? 'Advocacia tributária',
  })
}
