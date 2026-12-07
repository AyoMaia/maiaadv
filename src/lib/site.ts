/**
 * Configuração central do site. Ajuste aqui os dados do escritório:
 * todo o restante (metadados, JSON-LD, sitemap, rodapé) lê deste arquivo.
 */

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  // Definida automaticamente pela Vercel com o domínio de produção.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  return 'http://localhost:3000'
}

export const siteConfig = {
  name: 'Maia Advocacia',
  legalName: 'Maia Advocacia',
  url: resolveSiteUrl().replace(/\/$/, ''),
  locale: 'pt_BR',
  title: 'Maia Advocacia | Advogado tributarista para empresas',
  description:
    'Escritório de advocacia tributária liderado pelo Dr. Jorge Maia. Diagnóstico e planejamento tributário, recuperação de créditos de PIS/COFINS e ICMS, defesa em autuações e execuções fiscais. Atendimento online em todo o Brasil.',
  lawyer: {
    name: 'Jorge Maia',
    title: 'Advogado tributarista',
    // Preencha com o número da OAB (ex.: 'OAB/SC 00.000') para exibir no rodapé e no JSON-LD.
    oab: '',
  },
  phone: '+55 48 9203-6767',
  whatsapp: '554892036767',
  // Preencha para exibir no site e no JSON-LD (melhora SEO local e Google Business Profile).
  email: '',
  address: {
    street: '',
    city: '',
    region: 'SC',
    postalCode: '',
    country: 'BR',
  },
  areaServed: 'Brasil',
  stats: [
    { value: 15, prefix: '+', label: 'anos de experiência' },
    { value: 50, prefix: '+', label: 'cursos e certificações' },
    { value: 100, prefix: '+', label: 'clientes atendidos' },
  ],
  developer: { name: 'WebCode' },
} as const

export function whatsappLink(message = 'Olá! Vim pelo site da Maia Advocacia e gostaria de falar com um advogado tributarista.') {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
}

export const navigation = [
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Como funciona', href: '/#como-funciona' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Dúvidas', href: '/#duvidas' },
] as const

export const taxes = [
  'PIS',
  'COFINS',
  'ICMS',
  'ICMS-ST',
  'IPI',
  'ISS',
  'IRPJ',
  'CSLL',
  'INSS patronal',
  'Simples Nacional',
  'Lucro Presumido',
  'Lucro Real',
  'IBS',
  'CBS',
  'Imposto Seletivo',
] as const

export type Faq = { question: string; answer: string }

export const faqs: Faq[] = [
  {
    question: 'O que faz um advogado tributarista?',
    answer:
      'O advogado tributarista analisa a legislação de impostos aplicada ao seu negócio, identifica pagamentos indevidos e oportunidades legais de economia, recupera créditos junto à Receita Federal e às Fazendas estaduais e municipais e defende a empresa em fiscalizações, autos de infração e execuções fiscais.',
  },
  {
    question: 'Como saber se minha empresa paga imposto a mais?',
    answer:
      'O caminho é um diagnóstico tributário: revisamos notas fiscais, apurações e obrigações acessórias dos últimos 5 anos para comparar o que foi pago com o que a lei realmente exige. É comum encontrar regime tributário inadequado, créditos de PIS/COFINS não aproveitados e tributos recolhidos sobre bases indevidas.',
  },
  {
    question: 'É possível recuperar impostos pagos a mais?',
    answer:
      'Sim. O Código Tributário Nacional permite pedir a restituição ou compensação de tributos pagos indevidamente nos últimos 5 anos. Os valores podem ser compensados com tributos futuros ou restituídos, sempre corrigidos pela taxa Selic, pela via administrativa ou judicial, conforme o caso.',
  },
  {
    question: 'Qual a diferença entre planejamento tributário e sonegação?',
    answer:
      'Planejamento tributário (elisão fiscal) é organizar a empresa, antes do fato gerador, para pagar menos tributo dentro da lei. Sonegação (evasão fiscal) é omitir ou falsificar informações para não pagar o que é devido, o que é crime. Nosso trabalho é exclusivamente o primeiro.',
  },
  {
    question: 'Recebi uma notificação ou auto de infração. O que fazer?',
    answer:
      'Não ignore os prazos: em geral a defesa administrativa (impugnação) deve ser apresentada em 30 dias. Reúna a notificação e os documentos do período e procure um advogado tributarista para avaliar se a cobrança é devida, se há erros formais, decadência ou prescrição, e qual a melhor estratégia: defesa, parcelamento ou transação tributária.',
  },
  {
    question: 'O que é prescrição tributária?',
    answer:
      'É a perda do direito do Fisco de cobrar judicialmente um crédito tributário. Em regra, o prazo é de 5 anos contados da constituição definitiva do crédito (art. 174 do CTN). Já a decadência é o prazo de 5 anos para o Fisco lançar o tributo. Ambas podem extinguir a dívida e devem ser verificadas em toda defesa.',
  },
  {
    question: 'Como a reforma tributária afeta minha empresa?',
    answer:
      'A Emenda Constitucional 132/2023 e a Lei Complementar 214/2025 substituem gradualmente PIS, COFINS, IPI, ICMS e ISS pelo IBS e pela CBS, com transição de 2026 a 2033. Preços, contratos, créditos e até a escolha do regime tributário precisam ser revistos. Quanto antes a empresa simular os impactos, menor o risco.',
  },
  {
    question: 'O atendimento é apenas presencial?',
    answer:
      'Não. Atendemos empresas de todo o Brasil de forma 100% online: a conversa inicial é pelo WhatsApp ou videochamada, os documentos são enviados digitalmente e você acompanha cada etapa sem precisar se deslocar.',
  },
  {
    question: 'Quanto custa contratar um advogado tributarista?',
    answer:
      'Depende do serviço e da complexidade do caso. Em recuperação de créditos, é comum que os honorários sejam vinculados ao êxito. Na primeira conversa entendemos a sua situação e apresentamos uma proposta clara, por escrito, antes de qualquer contratação.',
  },
]
