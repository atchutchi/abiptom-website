'use client'

import { useState } from 'react'
import { Search, X } from 'lucide-react'

type Props = { onSearch: (query: string) => void; initialQuery?: string; pending?: boolean }

export function BlogSearch({ onSearch, initialQuery = '', pending = false }: Props) {
  const [query, setQuery] = useState(initialQuery)
  return (
    <form role="search" onSubmit={event => { event.preventDefault(); onSearch(query.trim()) }} className="flex min-h-14 w-full items-center gap-3 rounded-lg border border-white/25 bg-white/[0.04] pl-4 pr-2 focus-within:border-obys-gold focus-within:ring-1 focus-within:ring-obys-gold">
      <Search size={19} className="shrink-0 text-white/65" aria-hidden="true" />
      <label htmlFor="blog-search" className="sr-only">Pesquisar artigos</label>
      <input id="blog-search" name="q" type="search" maxLength={160} value={query} onChange={event => setQuery(event.target.value)} placeholder="Pesquisar um projecto ou uma marca" className="min-w-0 flex-1 bg-transparent py-3 text-base text-white outline-none placeholder:text-white/65 [&::-webkit-search-cancel-button]:hidden" />
      {query && <button type="button" onClick={() => { setQuery(''); onSearch('') }} aria-label="Limpar pesquisa" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-white/75 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-obys-gold"><X size={18} /></button>}
      <button type="submit" disabled={pending} className="min-h-11 shrink-0 rounded-md bg-obys-gold px-4 text-sm font-semibold text-black transition-colors hover:bg-[#FFD040] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60">Pesquisar</button>
    </form>
  )
}
