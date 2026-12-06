import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getBlogIndex } from '../lib/blog-index'
import { publishedBlogPosts } from '../lib/data/published-blog-posts'
import { partnershipNews } from '../lib/data/partnership-news'
const featuredSlug='abiptom-1xbet-um-ano-de-parceria'
test('a notícia em destaque não se repete na lista e nenhum artigo desaparece',()=>{
 const view=getBlogIndex(publishedBlogPosts,{featuredSlug})
 assert.equal(view.featured?.slug,featuredSlug)
 assert.equal(view.total,publishedBlogPosts.length)
 assert.equal(view.posts.length,6)
 assert.ok(!view.posts.some(post=>post.slug===featuredSlug))
})
test('pesquisa sem acentos combina com categoria e tema e não esconde a notícia destacada',()=>{
 const view=getBlogIndex([partnershipNews,publishedBlogPosts[0]],{featuredSlug,category:'marketing',tag:'1xbet',query:'Guine'})
 assert.equal(view.featured,undefined)
 assert.equal(view.posts.length,1)
 assert.equal(view.posts[0].slug,featuredSlug)
 const empty=getBlogIndex(publishedBlogPosts,{category:'sites',tag:'1xbet'})
 assert.equal(empty.total,0)
 assert.equal(empty.currentPage,1)
})
test('URLs com página inválida são normalizados sem duplicar o destaque entre páginas',()=>{
 const posts=Array.from({length:15},(_,i)=>({...publishedBlogPosts[0],id:String(i),slug:i===0?featuredSlug:`post-${i}`}))
 for(const page of ['NaN','0','-4','1.5'])assert.equal(getBlogIndex(posts,{featuredSlug,page}).currentPage,1)
 const last=getBlogIndex(posts,{featuredSlug,page:'999'})
 assert.equal(last.currentPage,3)
 assert.equal(last.featured,undefined)
 assert.equal(last.posts.length,2)
 assert.ok(!last.posts.some(post=>post.slug===featuredSlug))
})
