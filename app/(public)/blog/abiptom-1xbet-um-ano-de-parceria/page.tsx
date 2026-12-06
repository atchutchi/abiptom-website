import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { partnershipNews as post, partnershipNewsSections } from '@/lib/data/partnership-news'
import { pageMetadata } from '@/lib/seo'
import { getSiteOrigin } from '@/lib/site'

const baseMetadata = pageMetadata(`/blog/${post.slug}`)
export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: post.date,
    authors: ['Equipa ABIPTOM'],
    images: [{ url: post.coverImage, width: 1080, height: 810, alt: 'Equipa numa acção de promoção no âmbito da parceria ABIPTOM e 1XBET' }],
  },
  twitter: { ...baseMetadata.twitter, images: [post.coverImage] },
}

export default function PartnershipNewsPage() {
  const origin = getSiteOrigin()
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: 'pt-PT',
    articleSection: 'Marketing',
    url: `${origin}/blog/${post.slug}`,
    mainEntityOfPage: `${origin}/blog/${post.slug}`,
    image: `${origin}${post.coverImage}`,
    author: { '@id': `${origin}/#organization` },
    publisher: { '@id': `${origin}/#organization` },
  }

  return (
    <article className="bg-obys-dark pb-16 pt-28 text-white md:pb-24 lg:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <header className="obys-container mx-auto px-6 lg:px-10">
        <Link href="/blog?categoria=marketing" className="inline-flex min-h-11 items-center text-sm text-obys-text-secondary underline underline-offset-4 hover:text-obys-gold">Voltar a Marketing</Link>
        <div className="mb-8 mt-8 flex items-center gap-6" aria-label="ABIPTOM e 1XBET">
          <Image src="/brand/abiptom-logo.png" alt="ABIPTOM" width={56} height={56} className="h-14 w-14 object-contain" />
          <span className="text-2xl text-white/40" aria-hidden="true">×</span>
          <Image src="/images/clients/1xbet.svg" alt="1XBET" width={132} height={48} className="h-10 w-32 object-contain" />
        </div>
        <h1 className="max-w-4xl font-display text-4xl leading-tight md:text-5xl lg:text-6xl">{post.title}</h1>
        <p className="mt-6 text-sm text-obys-text-secondary">Equipa ABIPTOM <span className="mx-2 text-obys-gold" aria-hidden="true">/</span> <time dateTime={post.date}>1 de Setembro de 2026</time></p>
        <p className="mb-10 mt-7 max-w-3xl text-lg leading-relaxed text-white/80">{post.excerpt}</p>
      </header>

      <figure className="obys-container--wide mx-auto px-6 lg:px-10">
        <Image src={post.coverImage} alt="Equipa numa acção de promoção no âmbito da parceria ABIPTOM e 1XBET" width={1080} height={810} priority sizes="(max-width: 1200px) 100vw, 1080px" className="mx-auto h-auto w-full max-w-[1080px]" />
        <figcaption className="mx-auto mt-4 max-w-[1080px] text-sm leading-relaxed text-obys-text-secondary">Equipa de promoção numa actividade presencial. Fotografia disponibilizada pela ABIPTOM.</figcaption>
      </figure>

      <div className="mx-auto max-w-3xl px-6 pt-12 lg:px-10">
        {partnershipNewsSections.map(section => (
          <section key={section.title} className="mb-10">
            <h2 className="mb-5 font-display text-3xl leading-tight md:text-4xl">{section.title}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph} className="mb-5 text-lg leading-relaxed text-white/80">{paragraph}</p>)}
          </section>
        ))}
      </div>

      <div className="obys-container--wide mx-auto grid items-start gap-8 px-6 md:grid-cols-2 lg:px-10">
        <figure>
          <Image src="/images/blog/parceria-1xbet/coordenacao-no-terreno.webp" alt="Momento de coordenação com a equipa de promoção no terreno" width={1080} height={810} sizes="(max-width: 767px) 100vw, 50vw" className="h-auto w-full" />
          <figcaption className="mt-4 text-sm leading-relaxed text-obys-text-secondary">Coordenação e preparação da actividade com a equipa no terreno.</figcaption>
        </figure>
        <figure className="mx-auto w-full max-w-md">
          <Image src="/images/blog/parceria-1xbet/acao-presencial.webp" alt="Registo de contacto durante uma acção presencial de comunicação" width={960} height={1280} sizes="(max-width: 767px) 100vw, 448px" className="h-auto w-full" />
          <figcaption className="mt-4 text-sm leading-relaxed text-obys-text-secondary">Registo de uma acção presencial no âmbito da parceria.</figcaption>
        </figure>
      </div>
      <footer className="obys-container mx-auto mt-14 border-t border-obys-border-dark px-6 pt-8 lg:px-10">
        <Link href="/blog" className="inline-flex min-h-11 items-center text-obys-gold underline underline-offset-4 hover:text-white">Ver outras notícias da ABIPTOM</Link>
      </footer>
    </article>
  )
}
