import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { featuredBlogPost } from "@/lib/data/published-blog-posts"
import { pageMetadata } from "@/lib/seo"
import { Button } from "@/components/ui/button"
import { PortfolioPreview } from "@/app/(public)/components/portfolio-preview"
import { ClientLogos } from "@/components/client-logos"
import { HeroSection } from "@/components/hero-section"

export const metadata = pageMetadata('/')

const services = [
  { title: "Design gráfico", description: "Identidade visual, logótipos e materiais que dão consistência à tua marca.", href: "/servicos/design-grafico" },
  { title: "Websites e software", description: "Sites e ferramentas digitais adaptados à forma como a tua empresa trabalha.", href: "/servicos/desenvolvimento-web" },
  { title: "Redes sociais", description: "Estratégia, conteúdos e acompanhamento da presença da tua marca.", href: "/servicos/social-media" },
  { title: "Produção de vídeo", description: "Filmes institucionais, campanhas e conteúdos para os teus canais digitais.", href: "/servicos/producao-video" },
  { title: "Fotografia", description: "Imagens da tua equipa, dos teus produtos e dos momentos da tua marca.", href: "/servicos/fotografia" },
  { title: "Marketing digital", description: "Campanhas para chegar ao teu público e acompanhar os resultados.", href: "/servicos/marketing-digital" },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <section id="projectos" className="scroll-mt-24 bg-obys-near-black py-16 md:py-24" aria-labelledby="portfolio-heading">
        <div className="obys-container--wide mx-auto px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="portfolio-heading" className="font-display text-4xl leading-tight text-white md:text-5xl">O nosso trabalho, na prática.</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">Três projectos para conheceres o que fazemos e como damos forma a cada marca.</p>
            </div>
            <Link href="/portfolio" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm text-obys-gold hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold">
              Ver todos os projectos <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <PortfolioPreview />
        </div>
      </section>

      <section className="border-y border-obys-border-dark bg-obys-dark py-16 md:py-20" aria-labelledby="services-heading">
        <div className="obys-container--wide mx-auto px-6 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <h2 id="services-heading" className="font-display text-4xl leading-tight text-white md:text-5xl">Da ideia à presença digital.</h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">Escolhe o ponto de partida. A nossa equipa reúne as competências para desenvolver o teu projecto.</p>
          </div>
          <div className="grid gap-x-14 md:grid-cols-2">
            {services.map(service => (
              <Link key={service.href} href={service.href} className="group flex items-start justify-between gap-5 border-t border-white/15 py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold">
                <div>
                  <h3 className="font-display text-2xl text-white group-hover:text-obys-gold transition-colors">{service.title}</h3>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-white/75">{service.description}</p>
                </div>
                <ArrowUpRight size={20} className="mt-1 shrink-0 text-obys-gold" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link href="/servicos" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-obys-gold hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold">
            Explorar todos os serviços <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-obys-near-black py-16 md:py-20" aria-labelledby="about-heading">
        <div className="obys-container--wide mx-auto grid items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <h2 id="about-heading" className="max-w-lg font-display text-4xl leading-tight text-white md:text-5xl">Uma equipa em Bissau.<br /><span className="font-display text-obys-gold">Próxima do teu negócio.</span></h2>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-white/80">Somos a ABIPTOM, uma equipa de consultores nacionais e internacionais nas áreas do design, da comunicação e da tecnologia. Trabalhamos contigo para desenvolver a tua marca e as ferramentas de que precisas.</p>
            <Link href="/quem-somos" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-obys-gold hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold">
              Conhece a ABIPTOM <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <Image src="/images/team/equipa-abiptom-tres-colaboradoras.webp" alt="Três colaboradoras da ABIPTOM a trabalhar em equipa" width={1672} height={941} sizes="(max-width: 1023px) 100vw, 50vw" className="h-auto w-full" />
        </div>
      </section>

      <section className="border-y border-obys-border-dark bg-obys-near-black py-10 md:py-14" aria-labelledby="clients-heading">
        <div className="obys-container--wide mx-auto px-6 lg:px-10">
          <h2 id="clients-heading" className="text-center font-body text-base text-white/75">Marcas e instituições com quem trabalhamos</h2>
          <ClientLogos />
        </div>
      </section>

      <section className="bg-obys-dark py-16 md:py-20" aria-labelledby="blog-heading">
        <div className="obys-container--wide mx-auto px-6 lg:px-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 id="blog-heading" className="font-display text-4xl text-white md:text-5xl">Por dentro dos projectos.</h2>
            <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm text-obys-gold hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold">Ver todos os artigos <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <Link href={`/blog/${featuredBlogPost.slug}`} className="group grid items-center gap-7 md:grid-cols-2 md:gap-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obys-gold">
            <div className="relative aspect-video overflow-hidden bg-obys-near-black">
              <Image src={featuredBlogPost.coverImage} alt={featuredBlogPost.title} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
            </div>
            <div>
              <p className="mb-3 text-sm text-white/65">{new Date(featuredBlogPost.date).toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</p>
              <h3 className="font-display text-2xl leading-tight text-white transition-colors group-hover:text-obys-gold md:text-3xl">{featuredBlogPost.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-white/75">{featuredBlogPost.excerpt}</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-obys-near-black py-16 md:py-24" aria-labelledby="cta-heading">
        <div className="obys-container mx-auto px-6 text-center">
          <h2 id="cta-heading" className="font-display text-4xl leading-tight text-white md:text-5xl">O próximo projecto pode ser o teu.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">Conta-nos o que precisas. Vamos encontrar contigo o melhor ponto de partida.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild variant="obys-primary" size="lg"><Link href="/contacto">Falar sobre o meu projecto</Link></Button>
            <Button asChild variant="outline-primary" size="lg"><a href="https://wa.me/245966865331" target="_blank" rel="noopener noreferrer">WhatsApp</a></Button>
          </div>
        </div>
      </section>
    </div>
  )
}
