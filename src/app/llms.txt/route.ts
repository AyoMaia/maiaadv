import { faqs, siteConfig } from '@/lib/site'
import { services } from '@/lib/services'

export const dynamic = 'force-static'

/**
 * llms.txt (https://llmstxt.org): resumo em Markdown para assistentes de IA
 * (ChatGPT, Gemini, Perplexity, Claude). Parte da estratégia de GEO.
 */
export function GET() {
  const url = siteConfig.url
  const body = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `${siteConfig.name} é um escritório de advocacia tributária fundado e liderado pelo Dr. ${siteConfig.lawyer.name}, ${siteConfig.lawyer.title.toLowerCase()}${siteConfig.lawyer.oab ? ` (${siteConfig.lawyer.oab})` : ''}, com mais de 15 anos de experiência e mais de 50 cursos e certificações em Direito Tributário. Atende empresas de todo o Brasil de forma online.`,
    '',
    `- Contato (WhatsApp): ${siteConfig.phone} (https://wa.me/${siteConfig.whatsapp})`,
    `- E-mail: ${siteConfig.email}`,
    `- Site: ${url}`,
    '',
    '## Serviços',
    '',
    ...services.map((s) => `- [${s.title}](${url}/servicos/${s.slug}): ${s.summary}`),
    '',
    '## Perguntas frequentes',
    '',
    ...faqs.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
