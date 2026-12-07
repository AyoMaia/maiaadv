import { Header } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { TaxMarquee } from '@/components/sections/TaxMarquee'
import { Problems } from '@/components/sections/Problems'
import { Services } from '@/components/sections/Services'
import { Process } from '@/components/sections/Process'
import { About } from '@/components/sections/About'
import { FaqSection } from '@/components/sections/FaqSection'
import { CallToAction } from '@/components/sections/CallToAction'
import { Footer } from '@/components/sections/Footer'
import { JsonLd } from '@/components/JsonLd'
import { faqs } from '@/lib/site'
import { faqSchema, graph } from '@/lib/schema'

export default function Home() {
  return (
    <>
      <JsonLd data={graph(faqSchema(faqs))} />
      <Header />
      <main id="conteudo">
        <Hero />
        <TaxMarquee />
        <Problems />
        <Services />
        <Process />
        <About />
        <FaqSection />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}
