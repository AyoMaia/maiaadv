# Maia Advocacia

Site institucional da Maia Advocacia, escritório de advocacia tributária do Dr. Jorge Maia.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Framer Motion · TypeScript.

## Desenvolvimento

```bash
npm ci
npm run dev       # http://localhost:3000
npm run build     # build de produção
npm run lint
npm run typecheck
```

Requer Node.js 22.22.2 ou superior.

## Onde editar o conteúdo

- `src/lib/site.ts`: dados do escritório (telefone, WhatsApp, OAB, e-mail, endereço), números, FAQ e menu.
- `src/lib/services.ts`: serviços. Cada item gera uma página em `/servicos/<slug>`, entra no sitemap, no JSON-LD e no `llms.txt`.

## Variáveis de ambiente

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domínio canônico (ex.: `https://www.seudominio.com.br`). Na Vercel, se ausente, usa o domínio de produção do projeto. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Código de verificação do Google Search Console. |

## SEO e GEO

- Metadados completos (title, description, canonical, Open Graph, Twitter) em todas as páginas.
- Imagens Open Graph geradas automaticamente (`opengraph-image.tsx`).
- Dados estruturados schema.org: `LegalService`, `Person`, `WebSite`, `Service`, `BreadcrumbList` e `FAQPage`.
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest` e `llms.txt` gerados a partir do conteúdo.
- Páginas de serviço com resumo direto ("Em resumo"), perguntas e respostas e linguagem factual, o formato que buscadores e assistentes de IA citam.

## Segurança da cadeia de dependências

O `.npmrc` desativa scripts de instalação (`ignore-scripts=true`), a principal porta de entrada de worms do npm como o Shai-Hulud, e fixa versões exatas. Sempre instale com `npm ci` e revise o `package-lock.json` em cada atualização.
