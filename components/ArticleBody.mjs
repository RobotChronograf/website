import {createElement as h} from 'react'
import {EditorialMarkdown,editorialLinks,safeEditorialHref} from '../lib/editorial/markdown-v1.mjs'
import {eligibleRelatedLinks} from '../lib/cms/editorial-v1.mjs'
import {SITE_ORIGIN} from '../lib/cms/delivery.mjs'
import {approvedTrustPaths} from '../lib/editorial/trust.mjs'
import {topics,topicPath,hasApprovedTopics} from '../lib/editorial/topics.mjs'
const linkStyle='text-indigo-300 underline underline-offset-4 break-words'
export default function ArticleBody({article:a,listed=[]}){
 const related=eligibleRelatedLinks(a,listed)
 const allowed=['/','/articles',...approvedTrustPaths(),...(hasApprovedTopics()?['/topics']:[]),...topics.filter(t=>t.approved===true).map(t=>topicPath(t.slug)),...listed.filter(x=>x.listed===true).map(x=>'/articles/'+x.slug)]
 const present=new Set(editorialLinks(a.body.markdown))
 // Preserve the full sources array in the DTO; omit only a redundant visual link
 // when the body already contains it. Never show editor notes or verified_at as fact checking.
 const extra=a.sources.filter(s=>{const href=safeEditorialHref(s.url);return href&&!present.has(href)&&new URL(href).origin!==SITE_ORIGIN})
 return h('div',{className:'min-w-0 max-w-full'},
  h(EditorialMarkdown,{markdown:a.body.markdown,theme:'dark',siteOrigin:SITE_ORIGIN,allowedInternalPaths:allowed}),
  extra.length?h('section',{className:'mt-12 border-t border-white/10 pt-8','aria-label':'Additional sources'},h('h2',{className:'text-2xl'},'Additional sources'),h('ul',{className:'mt-4 space-y-3'},extra.map((s,i)=>h('li',{key:i},h('a',{href:safeEditorialHref(s.url),className:linkStyle,target:'_blank',rel:'noopener noreferrer'},s.title))))):null,
  related.length?h('nav',{className:'mt-12 border-t border-white/10 pt-8','aria-label':'Related published research'},h('h2',{className:'text-2xl'},'Related research'),h('ul',{className:'mt-4 space-y-3'},related.map(l=>h('li',{key:l.path},h('a',{href:l.path,className:linkStyle},l.label))))):null
 )
}
