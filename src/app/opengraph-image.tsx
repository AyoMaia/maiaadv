import { ogSize, renderOgImage } from '@/lib/og'

export const alt = 'Maia Advocacia: advogado tributarista para empresas'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOgImage({
    eyebrow: 'Advocacia tributária',
    title: 'Sua empresa pode estar pagando mais imposto do que deveria.',
  })
}
