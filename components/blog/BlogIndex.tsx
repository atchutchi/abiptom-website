'use client'

import { useEffect, useMemo, useState, useTransition } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import type { BlogPost } from '@/lib/types/blog'
import { getAllCategories, getAllTags } from '@/lib/utils/blog'
import { getBlogIndex, type BlogFilters } from '@/lib/blog-index'
import { BlogSearch } from './BlogSearch'

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold'
const categoryName = (name: string) => name === 'projectos de Sucesso' ? 'Projectos de sucesso' : name
const dateLabel = (date: string) => {
  const value = new Date(date)
  if (!Number.isFinite(value.getTime())) return ''
  const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  return value.getUTCDate() + ' ' + months[value.getUTCMonth()] + ' ' + value.getUTCFullYear()
}

function usablePost(value: unknown): value is BlogPost {
  if (!value || typeof value !== 'object') return false
  const post = value as Partial<BlogPost>
  return typeof post.id === 'string' && typeof post.slug === 'string' &&
    typeof post.title === 'string' && typeof post.excerpt === 'string' &&
    typeof post.content === 'string' && typeof post.coverImage === 'string' &&
    typeof post.date === 'string' && typeof post.readingTime === 'string' &&
    Array.isArray(post.categories) && post.categories.every(item => item && typeof item.name === 'string' && typeof item.slug === 'string') &&
    Array.isArray(post.tags) && post.tags.every(item => item && typeof item.name === 'string' && typeof item.slug === 'string')
}

export function BlogIndex({ initialPosts, filters, featuredSlug }: { initialPosts: BlogPost[]; filters: BlogFilters; featuredSlug: string }) {
  const router = useRouter()
  const [posts, setPosts] = useState(initialPosts)
  const [pending, startTransition] = useTransition()
  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)
    void fetch('/api/blog/posts', { cache: 'no-store', signal: controller.signal })
      .then(async response => {
        if (!response.ok) return
        const data: unknown = await response.json()
        if (Array.isArray(data)) {
          const published = data.filter(usablePost)
          if (published.length) setPosts(published)
        }
      })
      .catch(() => { /* Os artigos publicados continuam disponíveis. */ })
      .finally(() => clearTimeout(timeout))
    return () => { clearTimeout(timeout); controller.abort() }
  }, [])

  const view = useMemo(() => getBlogIndex(posts, { ...filters, featuredSlug }), [posts, filters, featuredSlug])
  const categories = useMemo(() => getAllCategories(posts), [posts])
  const tags = useMemo(() => getAllTags(posts), [posts])
  const selectedCategory = categories.find(category => category.slug === filters.category)
  const selectedTag = tags.find(tag => tag.slug === filters.tag)
  const resultTitle = view.filtered
    ? selectedCategory ? categoryName(selectedCategory.name) : 'Resultados da pesquisa'
    : 'Mais para descobrir'

  const hrefFor = (changes: Record<string, string | undefined>) => {
    const params = new URLSearchParams()
    if (filters.category) params.set('categoria', filters.category)
    if (filters.tag) params.set('tag', filters.tag)
    if (filters.query) params.set('q', filters.query)
    for (const [key, value] of Object.entries(changes)) {
      if (value) params.set(key, value)
      else params.delete(key)
    }
    const query = params.toString()
    return '/blog' + (query ? '?' + query : '')
  }
  const navigate = (changes: Record<string, string | undefined>) => startTransition(() => router.push(hrefFor(changes), { scroll: false }))

  return (
    <div className="obys-container--wide mx-auto px-6 pb-20 lg:px-10 lg:pb-28">
        {view.featured && (
          <section aria-labelledby="blog-featured-heading" className="mb-10 md:mb-14">
            <Link href={'/blog/' + view.featured.slug} className={'group grid items-center gap-7 md:grid-cols-[1.12fr_1fr] md:gap-10 lg:gap-14 ' + focus}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-white/5">
                <Image src={view.featured.coverImage} alt="" fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none" />
              </div>
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <span className="text-obys-gold">Em destaque</span>
                  <span className="text-white/65">{view.featured.categories[0]?.name}</span>
                </div>
                <h2 id="blog-featured-heading" className="font-display text-4xl leading-[1.1] text-white transition-colors group-hover:text-obys-gold lg:text-5xl">{view.featured.title}</h2>
                <p className="mt-5 max-w-prose text-base leading-relaxed text-white/75">{view.featured.excerpt}</p>
                <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/65"><time dateTime={view.featured.date}>{dateLabel(view.featured.date)}</time><span>{view.featured.readingTime}</span></p>
                <span className="mt-7 inline-flex min-h-11 items-center gap-3 text-base text-obys-gold">Ler notícia <ArrowUpRight size={21} aria-hidden="true" /></span>
              </div>
            </Link>
          </section>
        )}

      <section aria-label="Pesquisar e filtrar artigos" id="pesquisa-artigos" className="scroll-mt-24 mb-10 border-y border-white/15 py-6 md:mb-14">
        <div className="grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_240px]">
          <div className="max-w-2xl">
            <BlogSearch key={filters.query || ''} initialQuery={filters.query} onSearch={query => navigate({ q: query })} pending={pending} />
          </div>
          <div>
            <label htmlFor="blog-topic" className="mb-2 block text-sm text-white/70">Explorar por tema</label>
            <select id="blog-topic" value={filters.tag || ''} onChange={event => navigate({ tag: event.target.value })} className={'min-h-14 w-full rounded-lg border border-white/25 bg-obys-near-black px-4 text-base text-white [color-scheme:dark] ' + focus}>
              <option value="">Todos os temas</option>
              {tags.map(tag => <option key={tag.slug} value={tag.slug}>{tag.name}</option>)}
            </select>
          </div>
        </div>
        <nav aria-label="Categorias do blog" className="mt-5 flex flex-wrap gap-2">
          <Link href={hrefFor({ categoria: undefined })} scroll={false} prefetch={false} aria-current={!filters.category ? 'page' : undefined} className={['inline-flex min-h-11 items-center rounded-full border px-5 text-sm transition-colors', !filters.category ? 'border-obys-gold bg-obys-gold font-semibold text-black' : 'border-white/20 text-white/80 hover:border-white/60 hover:text-white', focus].join(' ')}>Todos</Link>
          {categories.map(category => (
            <Link key={category.slug} href={hrefFor({ categoria: category.slug })} scroll={false} prefetch={false} aria-current={filters.category === category.slug ? 'page' : undefined} className={['inline-flex min-h-11 items-center rounded-full border px-5 text-sm transition-colors', filters.category === category.slug ? 'border-obys-gold bg-obys-gold font-semibold text-black' : 'border-white/20 text-white/80 hover:border-white/60 hover:text-white', focus].join(' ')}>
              {categoryName(category.name)}
            </Link>
          ))}
        </nav>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p role="status" aria-live="polite" className="break-words text-white/65">
            {pending ? 'A actualizar os artigos…' : view.total + (view.total === 1 ? ' publicação' : ' publicações')}
            {filters.query && !pending ? ' para «' + filters.query + '»' : ''}
            {selectedTag && !pending ? ' no tema ' + selectedTag.name : ''}
          </p>
          {view.filtered && <Link href="/blog" scroll={false} className={'inline-flex min-h-11 items-center text-obys-gold underline underline-offset-4 hover:text-white ' + focus}>Limpar filtros</Link>}
        </div>
      </section>

      <div aria-busy={pending}>


        <section aria-labelledby="blog-results-heading" id="artigos" className="scroll-mt-28">
          <div className="mb-8 flex items-center justify-between gap-5">
            <h2 id="blog-results-heading" className="font-display text-3xl text-white md:text-4xl">{resultTitle}</h2>
            {!view.filtered && <ArrowDown size={22} className="text-obys-gold" aria-hidden="true" />}
          </div>
          {view.total === 0 ? (
            <div className="border-y border-white/15 py-16">
              <Search size={28} className="mb-5 text-obys-gold" aria-hidden="true" />
              <h3 className="font-display text-3xl text-white">Não encontrámos artigos com estes filtros.</h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">Experimenta outra palavra, escolhe um tema diferente ou volta a todas as publicações.</p>
              <Link href="/blog" scroll={false} className={'mt-7 inline-flex min-h-11 items-center gap-2 text-obys-gold underline underline-offset-4 ' + focus}>Ver todas as publicações <ArrowUpRight size={19} aria-hidden="true" /></Link>
            </div>
          ) : (
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {view.posts.map(post => (
                <article key={post.slug}>
                  <Link href={'/blog/' + post.slug} className={'group flex h-full flex-col border-b border-white/15 pb-7 ' + focus}>
                    <div className="relative mb-6 aspect-[16/10] w-full shrink-0 overflow-hidden rounded-sm bg-white/5">
                      <Image src={post.coverImage} alt="" fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
                    </div>
                    <p className="mb-3 text-sm text-obys-gold">{post.categories.map(category => categoryName(category.name)).join(' / ')}</p>
                    <h3 className="font-display text-2xl leading-tight text-white transition-colors group-hover:text-obys-gold lg:text-3xl">{post.title}</h3>
                    <p className="mt-4 line-clamp-3 text-base leading-relaxed text-white/75">{post.excerpt}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm text-white/65">
                      <time dateTime={post.date}>{dateLabel(post.date)}</time>
                      <span>{post.readingTime}</span>
                      <ArrowUpRight size={20} className="ml-auto shrink-0 text-obys-gold" aria-hidden="true" />
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
          {view.totalPages > 1 && (
            <nav aria-label="Páginas do blog" className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {view.currentPage > 1 && <Link href={hrefFor({ page: String(view.currentPage - 1) }) + '#artigos'} className={'flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/25 text-white ' + focus} aria-label="Página anterior"><ChevronLeft size={20} /></Link>}
              {Array.from({ length: view.totalPages }, (_, index) => index + 1).filter(page => page === 1 || page === view.totalPages || Math.abs(page - view.currentPage) <= 1).map((page, index, pages) => (
                <span key={page} className="flex items-center gap-2">
                  {index > 0 && page - pages[index - 1] > 1 && <span className="px-2 text-white/65" aria-hidden="true">…</span>}
                  <Link href={hrefFor({ page: String(page) }) + '#artigos'} aria-current={page === view.currentPage ? 'page' : undefined} aria-label={'Página ' + page} className={['flex min-h-11 min-w-11 items-center justify-center rounded-lg border text-sm', page === view.currentPage ? 'border-obys-gold bg-obys-gold font-semibold text-black' : 'border-white/25 text-white hover:border-obys-gold', focus].join(' ')}>{page}</Link>
                </span>
              ))}
              {view.currentPage < view.totalPages && <Link href={hrefFor({ page: String(view.currentPage + 1) }) + '#artigos'} className={'flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/25 text-white ' + focus} aria-label="Página seguinte"><ChevronRight size={20} /></Link>}
            </nav>
          )}
        </section>
      </div>
    </div>
  )
}
