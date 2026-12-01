import {SITE_ORIGIN,validSlug} from '../cms/delivery.mjs'
import {topics,topicPath,hasApprovedTopics} from '../editorial/topics.mjs'
import {approvedTrustPaths} from '../editorial/trust.mjs'

export const CANONICAL_ORIGIN=SITE_ORIGIN
export const SITE_NAME='Robot Chronograf'
export const SITE_DESCRIPTION='Research into temporal representation, synchronization and provenance for embodied intelligent agents.'
// CHWEB-0.4A.1 is deliberately locked. Changing this requires a reviewed release,
// verified canonical domain, alias isolation, rights clearance and CMS acceptance.
export const RELEASE_APPROVED=false

export function makeSeoPolicy({releaseApproved=false,environment,enableIndexing}={}){
  const indexing=releaseApproved===true&&environment==='production'&&enableIndexing==='1'
  return {indexing}
}
export function currentSeoPolicy(){
  return makeSeoPolicy({releaseApproved:RELEASE_APPROVED,environment:process.env.VERCEL_ENV,enableIndexing:process.env.CHWEB_ENABLE_INDEXING})
}
export function robotsMeta(policy,{index=true,follow=true}={}){
  return {index:policy.indexing===true&&index===true,follow:policy.indexing===true&&index===true&&follow===true}
}
export function robotsRules(policy){
  return policy.indexing===true
    ? {rules:{userAgent:'*',allow:'/'},sitemap:CANONICAL_ORIGIN+'/sitemap.xml'}
    : {rules:{userAgent:'*',disallow:'/'}}
}
export function canonicalUrl(path){
  if(typeof path!=='string'||!/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*)?$/.test(path))throw new Error('Invalid canonical path')
  return CANONICAL_ORIGIN+path
}
export function pageMetadata({path,title,description,index=true,follow=true,type='website'},policy=currentSeoPolicy()){
  const url=canonicalUrl(path)
  return {title,description,alternates:{canonical:url},robots:robotsMeta(policy,{index,follow}),
    openGraph:{type,siteName:SITE_NAME,locale:'en_US',title,description,url},
    twitter:{card:'summary',title,description}}
}
function validArticle(a,now){
  if(!a||!validSlug(a.slug)||typeof a.title!=='string'||!a.title.trim()||typeof a.summary!=='string'||!a.summary.trim()||typeof a.publishedAt!=='string')return false
  const stamp=Date.parse(a.publishedAt)
  return Number.isFinite(stamp)&&stamp<=now&&a.canonicalUrl===canonicalUrl('/articles/'+a.slug)
}
export function articleMetadata(a,policy=currentSeoPolicy(),now=Date.now()){
  if(!validArticle(a,now))return {title:'Article unavailable',robots:{index:false,follow:false}}
  const title=a.seo?.title??a.title,description=a.seo?.description??a.summary
  const metadata=pageMetadata({path:'/articles/'+a.slug,title,description,index:a.robotsIndex===true,follow:a.robotsFollow===true,type:'article'},policy)
  metadata.openGraph={...metadata.openGraph,title:a.seo?.ogTitle??title,description:a.seo?.ogDescription??description,publishedTime:a.publishedAt}
  metadata.twitter={card:a.seo?.twitterCard??'summary',title,description}
  return metadata
}
// Input MUST be the normalized result of articles.list(), not raw CMS rows.
export function indexableArticles(publications,now=Date.now()){
  if(!Array.isArray(publications))throw new Error('Invalid publication list')
  const counts=new Map()
  for(const a of publications)if(a&&validSlug(a.slug))counts.set(a.slug,(counts.get(a.slug)??0)+1)
  return publications.filter(a=>validArticle(a,now)&&a.robotsIndex===true&&counts.get(a.slug)===1)
}
export function sitemapEntries(policy,publications=[],now=Date.now()){
  if(policy.indexing!==true)return []
  const approved=topics.filter(t=>t.approved===true)
  const articleRows=indexableArticles(publications,now)
  return [
    {url:canonicalUrl('/')},
    ...approvedTrustPaths().map(path=>({url:canonicalUrl(path)})),
    ...(hasApprovedTopics()?[{url:canonicalUrl('/topics')}]:[]),
    ...approved.map(t=>({url:canonicalUrl(topicPath(t.slug))})),
    ...(articleRows.length?[{url:canonicalUrl('/articles')}]:[]),
    ...articleRows.map(a=>({url:a.canonicalUrl}))
  ]
}
export function siteJsonLd(){
  return {'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':CANONICAL_ORIGIN+'/#organization',name:SITE_NAME,url:canonicalUrl('/')},
    {'@type':'WebSite','@id':CANONICAL_ORIGIN+'/#website',name:SITE_NAME,url:canonicalUrl('/'),description:SITE_DESCRIPTION,inLanguage:'en',publisher:{'@id':CANONICAL_ORIGIN+'/#organization'}}
  ]}
}
export function breadcrumbJsonLd(items){
  return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map(({name,path},i)=>({'@type':'ListItem',position:i+1,name,item:canonicalUrl(path)}))}
}
export function articleJsonLd(a,now=Date.now()){
  if(!validArticle(a,now))return null
  return {'@context':'https://schema.org','@type':'TechArticle',headline:a.title,description:a.summary,datePublished:a.publishedAt,mainEntityOfPage:a.canonicalUrl,url:a.canonicalUrl,inLanguage:'en',publisher:{'@id':CANONICAL_ORIGIN+'/#organization'}}
}
export function safeJsonLd(value){return JSON.stringify(value).replace(/</g,'\\u003c')}

// Approval of institutional copy does not imply an approved article byline.
export function trustPageMetadata(page,policy=currentSeoPolicy()){
  return pageMetadata({path:page.path,title:page.title,description:page.description,index:page.approved===true},policy)
}
export function trustPageJsonLd(page,policy=currentSeoPolicy()){
  const url=canonicalUrl(page.path)
  const approved=page.approved===true&&policy.indexing===true
  const schema={'@context':'https://schema.org','@type':approved?page.kind:'WebPage','@id':url+'#webpage',url,name:page.title,description:page.description,inLanguage:'en',isPartOf:{'@id':CANONICAL_ORIGIN+'/#website'}}
  if(approved&&page.kind==='AboutPage')schema.about={'@id':CANONICAL_ORIGIN+'/#organization'}
  if(approved&&page.kind==='ProfilePage')schema.mainEntity={'@type':'Person','@id':url+'#person',name:page.person.name,description:page.person.description,url}
  return schema
}
