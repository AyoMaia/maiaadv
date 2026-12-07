import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const ogSize = { width: 1200, height: 630 }

export async function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const logo = await readFile(join(process.cwd(), 'src/app/icon.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'radial-gradient(circle at 85% 110%, #6b5418 0%, #08090b 55%)',
          color: 'white',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={80} height={80} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 34, letterSpacing: 8 }}>MAIA</span>
            <span style={{ fontSize: 14, letterSpacing: 10, color: '#e4c25f' }}>ADVOCACIA</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 26, color: '#e4c25f', textTransform: 'uppercase', letterSpacing: 4 }}>
            {eyebrow}
          </span>
          <span style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, marginTop: 16, maxWidth: 1000 }}>
            {title}
          </span>
        </div>
        <span style={{ fontSize: 24, color: 'rgba(255,255,255,0.6)' }}>
          Advocacia tributária para empresas · Atendimento em todo o Brasil
        </span>
      </div>
    ),
    ogSize,
  )
}
