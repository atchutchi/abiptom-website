'use client'

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import type { BlogPost } from '@/lib/types/blog'

export type HomeNewsPost = Pick<BlogPost, 'slug' | 'title' | 'excerpt' | 'date' | 'coverImage'>
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-obys-gold'
const control = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-obys-gold hover:text-obys-gold '
const motionQuery = '(prefers-reduced-motion: reduce)'
function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}
function subscribeVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback)
  return () => document.removeEventListener('visibilitychange', callback)
}
const motionSnapshot = () => window.matchMedia(motionQuery).matches
const visibilitySnapshot = () => !document.hidden
const serverSnapshot = () => true

export function HomeNewsCarousel({ posts }: { posts: HomeNewsPost[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [inView, setInView] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const reducedMotion = useSyncExternalStore(subscribeMotion, motionSnapshot, serverSnapshot)
  const pageVisible = useSyncExternalStore(subscribeVisibility, visibilitySnapshot, serverSnapshot)
  const opts = useMemo(() => ({ loop: posts.length > 1, duration: reducedMotion ? 0 : 25 }), [posts.length, reducedMotion])
  const playing = posts.length > 1 && !paused && !hovered && !focused && !dragging && !reducedMotion && inView && pageVisible

  useEffect(() => {
    const element = container.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.5), { threshold: [0, 0.5] })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    const onDown = () => setDragging(true)
    const onUp = () => setDragging(false)
    api.on('select', onSelect).on('reInit', onSelect).on('pointerDown', onDown).on('pointerUp', onUp)
    return () => { api.off('select', onSelect).off('reInit', onSelect).off('pointerDown', onDown).off('pointerUp', onUp) }
  }, [api])

  useEffect(() => {
    if (!api || !playing) return
    const timer = window.setTimeout(() => api.scrollNext(), 8000)
    return () => window.clearTimeout(timer)
  }, [api, playing, current])

  if (!posts.length) return null
  return (
    <Carousel
      ref={container}
      opts={opts}
      setApi={setApi}
      aria-label="Notícias da ABIPTOM"
      aria-roledescription="carrossel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false) }}
      onKeyDownCapture={event => {
        if (!(event.target instanceof HTMLButtonElement)) return
        if (event.key === 'ArrowLeft') { event.preventDefault(); api?.scrollPrev() }
        if (event.key === 'ArrowRight') { event.preventDefault(); api?.scrollNext() }
      }}
    >
      {posts.length > 1 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          {!reducedMotion && (
            <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Activar passagem automática' : 'Pausar passagem automática'} className={control + 'order-2 gap-2 px-4 text-sm ' + focusRing}>
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              {paused ? 'Reproduzir' : 'Pausar'}
            </button>
          )}
          <div className="order-1 flex items-center gap-3">
            <button type="button" onClick={() => api?.scrollPrev()} aria-label="Notícia anterior" className={control + focusRing}><ArrowLeft size={18} aria-hidden="true" /></button>
            <span className="min-w-12 text-center text-sm tabular-nums text-white/70" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">{current + 1} / {posts.length}</span>
            <button type="button" onClick={() => api?.scrollNext()} aria-label="Notícia seguinte" className={control + focusRing}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
      )}
      <CarouselContent className="ml-0" aria-live={playing ? 'off' : 'polite'}>
        {posts.map((post, index) => (
          <CarouselItem key={post.slug} className="pl-0" aria-roledescription="notícia" aria-label={'Notícia ' + (index + 1) + ' de ' + posts.length} aria-hidden={index !== current} inert={index !== current}>
            <Link href={'/blog/' + post.slug} tabIndex={index === current ? 0 : -1} className={'group flex h-full flex-col gap-7 md:grid md:grid-cols-2 md:items-center md:gap-12 ' + focusRing}>
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-sm bg-obys-near-black md:aspect-[16/10]">
                <Image src={post.coverImage} alt="" fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="pb-1">
                <p className="mb-4 text-sm text-white/65"><time dateTime={post.date}>{new Date(post.date).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time></p>
                <h3 className="font-display text-3xl leading-tight text-white transition-colors group-hover:text-obys-gold md:text-4xl">{post.title}</h3>
                <p className="mt-5 text-base leading-relaxed text-white/75">{post.excerpt}</p>
                <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-obys-gold">Ler artigo <ArrowUpRight size={18} aria-hidden="true" /></span>
              </div>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      {posts.length > 1 && (
        <div role="group" aria-label="Escolher notícia" className="mt-6 flex flex-wrap justify-center gap-1">
          {posts.map((post, index) => (
            <button key={post.slug} type="button" onClick={() => api?.scrollTo(index)} aria-current={index === current ? true : undefined} aria-label={'Mostrar notícia ' + (index + 1) + ': ' + post.title} className={'flex h-11 w-11 items-center justify-center rounded-full ' + focusRing}>
              <span className={index === current ? 'h-2 w-6 rounded-full bg-obys-gold' : 'h-2 w-2 rounded-full bg-white/40'} aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </Carousel>
  )
}
