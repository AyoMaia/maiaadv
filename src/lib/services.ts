import type { Faq } from './site'

export type IconName =
  | 'search'
  | 'compass'
  | 'refund'
  | 'shield'
  | 'gavel'
  | 'layers'

export type Service = {
  slug: string
  icon: IconName
  title: string
  short: string
  /** Título SEO (até ~60 caracteres). */
  seoTitle: string
  /** Meta description (até ~155 caracteres). */
  seoDescription: string
  keywords: string[]
  /** Resposta direta de 2 a 3 frases: o trecho que buscadores e IAs citam. */
  summary: string
  audience: string[]
  deliverables: string[]
  steps: { title: string; description: string }[]
  faqs: Faq[]
}

export const services: Service[] = [
  {
    slug: 'diagnostico-tributario',
    icon: 'search',
    title: 'Diagnóstico tributário',
    short:
      'Raio-X dos últimos 5 anos da sua empresa para encontrar impostos pagos a mais, riscos fiscais e créditos esquecidos.',
    seoTitle: 'Diagnóstico tributário para empresas',
    seoDescription:
      'Descubra se sua empresa paga imposto a mais. Diagnóstico tributário dos últimos 5 anos com advogado tributarista: créditos, riscos e economia legal.',
    keywords: [
      'diagnóstico tributário',
      'auditoria tributária',
      'revisão fiscal',
      'empresa pagando imposto a mais',
    ],
    summary:
      'O diagnóstico tributário é uma análise jurídica e contábil dos tributos pagos pela empresa nos últimos 5 anos. Ele mostra onde há pagamento indevido, créditos que podem ser recuperados e riscos de autuação, e é o ponto de partida para reduzir a carga tributária de forma legal.',
    audience: [
      'Empresas do Simples Nacional, Lucro Presumido ou Lucro Real que nunca revisaram seus tributos',
      'Negócios que cresceram e mudaram de atividade, faturamento ou estrutura societária',
      'Empresários que suspeitam pagar imposto demais, mas não sabem por onde começar',
    ],
    deliverables: [
      'Levantamento de tributos pagos indevidamente ou a maior nos últimos 5 anos',
      'Mapa de créditos de PIS, COFINS, ICMS e IPI não aproveitados',
      'Identificação de riscos e contingências fiscais',
      'Relatório claro, com valores estimados e próximos passos recomendados',
    ],
    steps: [
      {
        title: 'Coleta de dados',
        description:
          'Recebemos SPEDs, notas fiscais e apurações de forma digital e segura.',
      },
      {
        title: 'Cruzamento e análise',
        description:
          'Confrontamos o que foi pago com a legislação e a jurisprudência atuais.',
      },
      {
        title: 'Relatório executivo',
        description:
          'Você recebe os achados em linguagem simples, com valores e prioridades.',
      },
    ],
    faqs: [
      {
        question: 'Quais documentos são necessários para o diagnóstico?',
        answer:
          'Em geral, os arquivos SPED Fiscal e Contribuições, as notas fiscais de entrada e saída e as guias de recolhimento dos últimos 5 anos. Seu contador costuma ter tudo isso e pode enviar diretamente para nós.',
      },
      {
        question: 'O diagnóstico interfere na rotina da empresa?',
        answer:
          'Não. A análise é feita a partir dos documentos digitais, sem auditoria presencial e sem interromper a operação. A empresa só precisa disponibilizar os arquivos.',
      },
    ],
  },
  {
    slug: 'planejamento-tributario',
    icon: 'compass',
    title: 'Planejamento tributário',
    short:
      'Escolha do regime e da estrutura mais econômicos para o seu negócio, com total segurança jurídica.',
    seoTitle: 'Planejamento tributário: pague menos imposto legalmente',
    seoDescription:
      'Planejamento tributário com advogado: escolha do regime (Simples, Presumido ou Real), estrutura societária e economia de impostos dentro da lei.',
    keywords: [
      'planejamento tributário',
      'elisão fiscal',
      'melhor regime tributário',
      'simples nacional ou lucro presumido',
    ],
    summary:
      'Planejamento tributário é a organização lícita da empresa, antes da ocorrência do fato gerador, para pagar o menor volume de tributos permitido por lei. Envolve escolher o regime tributário adequado, revisar a estrutura societária e aproveitar incentivos fiscais.',
    audience: [
      'Empresas que vão abrir, crescer, mudar de atividade ou de sócios',
      'Negócios em dúvida entre Simples Nacional, Lucro Presumido e Lucro Real',
      'Grupos empresariais e holdings que buscam eficiência fiscal',
    ],
    deliverables: [
      'Simulação comparativa entre os regimes tributários aplicáveis',
      'Revisão dos últimos 12 meses de atividade fiscal e contábil',
      'Análise de incentivos e benefícios fiscais federais e estaduais',
      'Plano de ação com parecer jurídico que sustenta cada decisão',
    ],
    steps: [
      {
        title: 'Entendimento do negócio',
        description:
          'Mapeamos atividade, margens, folha, faturamento e planos de crescimento.',
      },
      {
        title: 'Simulações',
        description:
          'Projetamos a carga tributária em cada cenário possível, inclusive pós-reforma.',
      },
      {
        title: 'Implementação',
        description:
          'Acompanhamos a mudança junto à contabilidade, com segurança jurídica.',
      },
    ],
    faqs: [
      {
        question: 'Quando é o melhor momento para fazer o planejamento tributário?',
        answer:
          'Antes do início de cada ano-calendário, já que a opção pelo regime tributário costuma ser feita em janeiro e vale para o ano inteiro. Mas mudanças de atividade, faturamento ou estrutura pedem revisão a qualquer momento.',
      },
      {
        question: 'Planejamento tributário é legal?',
        answer:
          'Sim. A Constituição e o Código Tributário Nacional garantem ao contribuinte o direito de organizar seus negócios da forma menos onerosa, desde que a operação seja real e tenha propósito negocial. O que é ilegal é a sonegação.',
      },
    ],
  },
  {
    slug: 'recuperacao-de-creditos-tributarios',
    icon: 'refund',
    title: 'Recuperação de créditos tributários',
    short:
      'Restituição ou compensação de PIS, COFINS, ICMS, IPI e INSS pagos indevidamente, corrigidos pela Selic.',
    seoTitle: 'Recuperação de créditos tributários (PIS, COFINS, ICMS)',
    seoDescription:
      'Recupere tributos pagos a mais nos últimos 5 anos: PIS, COFINS, ICMS, IPI e INSS. Restituição ou compensação corrigida pela Selic, com advogado tributarista.',
    keywords: [
      'recuperação de créditos tributários',
      'restituição de impostos',
      'compensação tributária',
      'exclusão do ICMS da base do PIS e COFINS',
      'crédito de PIS e COFINS',
    ],
    summary:
      'A recuperação de créditos tributários permite que a empresa receba de volta, ou use para abater tributos futuros, os valores pagos indevidamente nos últimos 5 anos, atualizados pela taxa Selic. Ela pode ser feita pela via administrativa ou judicial, conforme a tese aplicável.',
    audience: [
      'Empresas do Lucro Real e Presumido com alto volume de compras e despesas',
      'Comércios sujeitos ao ICMS-ST e indústrias com IPI',
      'Negócios do Simples Nacional com produtos monofásicos (bebidas, cosméticos, autopeças, farmácia)',
    ],
    deliverables: [
      'Apuração dos créditos com memória de cálculo auditável',
      'Aplicação de teses consolidadas nos tribunais superiores',
      'Pedidos de restituição ou compensação (PER/DCOMP) e ações judiciais quando necessário',
      'Acompanhamento até o efetivo aproveitamento dos valores',
    ],
    steps: [
      {
        title: 'Levantamento',
        description:
          'Identificamos as teses aplicáveis e estimamos o valor a recuperar.',
      },
      {
        title: 'Habilitação',
        description:
          'Formalizamos o pedido na Receita ou ajuizamos a ação adequada.',
      },
      {
        title: 'Aproveitamento',
        description:
          'Acompanhamos a compensação ou restituição até o crédito chegar ao caixa.',
      },
    ],
    faqs: [
      {
        question: 'Por quanto tempo é possível recuperar tributos pagos a mais?',
        answer:
          'O prazo geral é de 5 anos contados do pagamento indevido, conforme os artigos 165 e 168 do Código Tributário Nacional. Por isso, cada mês sem revisão representa créditos que deixam de poder ser recuperados.',
      },
      {
        question: 'Empresa do Simples Nacional pode recuperar créditos?',
        answer:
          'Pode. Um caso comum é o de produtos monofásicos, em que o PIS e a COFINS já foram recolhidos pelo fabricante e não deveriam ser pagos de novo no Simples. Também há créditos de ICMS-ST e de tributos recolhidos sobre receitas que não deveriam compor a base.',
      },
    ],
  },
  {
    slug: 'defesa-em-autuacoes-fiscais',
    icon: 'shield',
    title: 'Defesa em autuações fiscais',
    short:
      'Impugnações e recursos contra autos de infração da Receita Federal, Estados e Municípios.',
    seoTitle: 'Defesa em auto de infração e fiscalização tributária',
    seoDescription:
      'Recebeu um auto de infração ou notificação do Fisco? Advogado tributarista para impugnação, recursos ao CARF e tribunais administrativos estaduais.',
    keywords: [
      'auto de infração',
      'defesa administrativa tributária',
      'impugnação auto de infração',
      'recurso CARF',
      'fiscalização tributária',
    ],
    summary:
      'Quando a empresa recebe um auto de infração, tem em regra 30 dias para apresentar impugnação administrativa. Uma defesa técnica pode cancelar ou reduzir a cobrança apontando erros de cálculo, vícios formais, decadência ou interpretação equivocada da lei, sem necessidade de garantia.',
    audience: [
      'Empresas autuadas pela Receita Federal, Secretarias da Fazenda ou Prefeituras',
      'Contribuintes sob fiscalização ou que receberam intimação para prestar esclarecimentos',
      'Empresas com débitos em discussão no CARF ou em tribunais administrativos estaduais',
    ],
    deliverables: [
      'Análise da autuação e do risco envolvido',
      'Impugnação e recursos nas instâncias administrativas',
      'Sustentação oral e acompanhamento dos julgamentos',
      'Avaliação de parcelamento ou transação tributária quando for mais vantajoso',
    ],
    steps: [
      {
        title: 'Análise urgente',
        description: 'Verificamos prazos, valores e a fundamentação da cobrança.',
      },
      {
        title: 'Estratégia de defesa',
        description:
          'Definimos argumentos e provas, ou o melhor caminho de negociação.',
      },
      {
        title: 'Acompanhamento',
        description:
          'Atuamos em todas as instâncias até a decisão final do processo.',
      },
    ],
    faqs: [
      {
        question: 'Qual o prazo para contestar um auto de infração?',
        answer:
          'No âmbito federal, o prazo de impugnação é de 30 dias contados da ciência do auto de infração. Estados e municípios têm prazos próprios, geralmente semelhantes. Perder o prazo torna a cobrança definitiva na esfera administrativa.',
      },
      {
        question: 'Preciso pagar ou garantir o débito para me defender?',
        answer:
          'Não na esfera administrativa: a impugnação suspende a exigibilidade do crédito sem exigir depósito ou garantia. Isso permite discutir a cobrança sem comprometer o caixa da empresa.',
      },
    ],
  },
  {
    slug: 'execucao-fiscal-e-dividas-tributarias',
    icon: 'gavel',
    title: 'Execução fiscal e dívidas tributárias',
    short:
      'Defesa em execuções fiscais, negociação de débitos, transação tributária e proteção do patrimônio.',
    seoTitle: 'Advogado para execução fiscal e dívida tributária',
    seoDescription:
      'Defesa em execução fiscal, exceção de pré-executividade, embargos, transação tributária e parcelamento de dívidas com a Receita e a PGFN.',
    keywords: [
      'execução fiscal',
      'dívida ativa',
      'transação tributária PGFN',
      'exceção de pré-executividade',
      'embargos à execução fiscal',
    ],
    summary:
      'A execução fiscal é a ação judicial usada pelo Fisco para cobrar tributos inscritos em dívida ativa. A empresa pode se defender por exceção de pré-executividade ou embargos, alegando prescrição, nulidades ou cobrança indevida, ou negociar descontos por meio da transação tributária.',
    audience: [
      'Empresas e sócios citados em execução fiscal',
      'Contribuintes com débitos inscritos em dívida ativa da União, Estados ou Municípios',
      'Empresas com bloqueio de contas, bens ou certidão negativa (CND) negada',
    ],
    deliverables: [
      'Análise de prescrição, decadência e nulidades da cobrança',
      'Exceção de pré-executividade e embargos à execução',
      'Negociação de transação tributária e parcelamentos com a PGFN',
      'Medidas para liberar bloqueios e obter certidão de regularidade fiscal',
    ],
    steps: [
      {
        title: 'Raio-X da dívida',
        description:
          'Levantamos todos os débitos, processos e prazos em aberto.',
      },
      {
        title: 'Defesa ou acordo',
        description:
          'Escolhemos entre contestar a cobrança ou negociar a melhor condição.',
      },
      {
        title: 'Regularização',
        description: 'Buscamos a certidão e a tranquilidade para a empresa operar.',
      },
    ],
    faqs: [
      {
        question: 'Dívida tributária prescreve?',
        answer:
          'Sim. O Fisco tem 5 anos, contados da constituição definitiva do crédito, para cobrá-lo judicialmente (art. 174 do CTN). Dentro do processo também pode ocorrer a prescrição intercorrente, quando a execução fica parada por longo período.',
      },
      {
        question: 'O que é transação tributária?',
        answer:
          'É um acordo com a Procuradoria (PGFN, no caso federal) previsto na Lei 13.988/2020, que pode conceder descontos sobre juros e multas e prazos longos de pagamento, de acordo com a capacidade de pagamento da empresa.',
      },
    ],
  },
  {
    slug: 'reforma-tributaria',
    icon: 'layers',
    title: 'Consultoria na reforma tributária',
    short:
      'Prepare sua empresa para o IBS e a CBS: impactos em preços, contratos e créditos de 2026 a 2033.',
    seoTitle: 'Reforma tributária: consultoria para empresas (IBS e CBS)',
    seoDescription:
      'Entenda como a reforma tributária (EC 132/2023 e LC 214/2025) afeta sua empresa. Simulação de impactos do IBS e da CBS, revisão de contratos e preços.',
    keywords: [
      'reforma tributária',
      'IBS e CBS',
      'impacto da reforma tributária nas empresas',
      'LC 214/2025',
      'split payment',
    ],
    summary:
      'A reforma tributária substitui gradualmente PIS, COFINS, IPI, ICMS e ISS pelo IBS e pela CBS, com transição entre 2026 e 2033. As empresas precisam simular o novo custo tributário, revisar preços e contratos de longo prazo e adaptar sistemas ao split payment.',
    audience: [
      'Empresas de serviços, que tendem a sentir maior aumento de carga',
      'Negócios do Simples Nacional que vendem para outras empresas (B2B)',
      'Empresas com contratos longos, incentivos fiscais de ICMS ou operações interestaduais',
    ],
    deliverables: [
      'Simulação da carga tributária antes e depois da reforma',
      'Revisão de contratos, cláusulas de reajuste e formação de preços',
      'Análise do impacto sobre incentivos fiscais e créditos acumulados',
      'Roteiro de adaptação para o período de transição',
    ],
    steps: [
      {
        title: 'Mapeamento',
        description: 'Entendemos operações, cadeia de fornecedores e clientes.',
      },
      {
        title: 'Simulação',
        description:
          'Calculamos o impacto do IBS e da CBS em cada linha de receita.',
      },
      {
        title: 'Plano de transição',
        description:
          'Definimos ajustes de preço, contratos e regime ano a ano até 2033.',
      },
    ],
    faqs: [
      {
        question: 'Quando a reforma tributária começa a valer?',
        answer:
          'A transição começou em 2026, com alíquotas de teste da CBS e do IBS. A CBS substitui PIS e COFINS a partir de 2027, e o ICMS e o ISS são reduzidos gradualmente entre 2029 e 2032, até a extinção em 2033.',
      },
      {
        question: 'Empresa do Simples Nacional é afetada pela reforma?',
        answer:
          'Sim. O Simples continua existindo, mas empresas que vendem para outras empresas podem perder competitividade, porque o crédito transferido ao cliente é menor. A lei permite optar por recolher IBS e CBS fora do Simples, e essa escolha precisa ser simulada.',
      },
    ],
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
