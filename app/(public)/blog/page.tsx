import { BlogIndex } from '@/components/blog/BlogIndex'
import { publishedBlogPosts } from '@/lib/data/published-blog-posts'
import { partnershipNews } from '@/lib/data/partnership-news'
import { ArrowDown } from 'lucide-react'

type Query = Record<string, string | string[] | undefined>
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.slice(0, 160).trim() || ''

export default async function BlogPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams
  const filters = { category: first(query.categoria), tag: first(query.tag), query: first(query.q), page: first(query.page) }
  return (
    <div className="min-h-screen bg-obys-near-black pt-28 text-white lg:pt-32">
      <header className="obys-container--wide mx-auto px-6 pb-8 lg:px-10">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-sm text-obys-gold">Blog ABIPTOM</p>
          <a href="#pesquisa-artigos" className="inline-flex min-h-11 items-center gap-2 text-sm text-white/75 hover:text-obys-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold">Explorar artigos <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <h1 className="max-w-4xl text-balance font-display text-4xl leading-[1.05] tracking-[-0.02em] md:text-6xl">Por dentro da ABIPTOM.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">Projectos, parcerias e ideias que partilhamos a partir de Bissau.</p>
      </header>
      <BlogIndex initialPosts={publishedBlogPosts} filters={filters} featuredSlug={partnershipNews.slug} />
    </div>
  )
}
