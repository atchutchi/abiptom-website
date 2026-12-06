import type { BlogPost } from './types/blog'

export type BlogFilters = { category?: string; tag?: string; query?: string; page?: string; featuredSlug?: string }
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

export function getBlogIndex(posts: BlogPost[], filters: BlogFilters) {
  const query = normalize(filters.query || '')
  const filtered = posts.filter(post =>
    (!filters.category || post.categories.some(category => category.slug === filters.category)) &&
    (!filters.tag || post.tags.some(tag => tag.slug === filters.tag)) &&
    (!query || normalize([post.title, post.excerpt, post.content, ...post.categories.map(category => category.name), ...post.tags.map(tag => tag.name)].join(' ')).includes(query))
  )
  const editorial = !filters.category && !filters.tag && !query
    ? filtered.find(post => post.slug === filters.featuredSlug) ?? filtered.find(post => post.featured) ?? filtered[0]
    : undefined
  const list = editorial ? filtered.filter(post => post.slug !== editorial.slug) : filtered
  const totalPages = Math.max(1, Math.ceil(list.length / 6))
  const requestedPage = Number(filters.page || 1)
  const currentPage = Math.min(totalPages, Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1)
  return {
    featured: currentPage === 1 ? editorial : undefined,
    posts: list.slice((currentPage - 1) * 6, currentPage * 6),
    total: filtered.length,
    currentPage,
    totalPages,
    filtered: Boolean(filters.category || filters.tag || query),
  }
}
