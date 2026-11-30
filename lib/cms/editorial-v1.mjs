// Read-only consumer of exact CMS editorial delivery v1. The owner SQL filters
// site/domain, public eligibility, active published version and scheduling.
// This adapter accepts only responses of those RPCs; it never creates authority
// by inventing status or visibility fields. No credentials or live client here.
import {SITE_CODE,SITE_ORIGIN,validSlug} from './delivery.mjs'
import {safeEditorialHref,MAX_MARKDOWN} from '../editorial/markdown-v1.mjs'
export const SITE_DOMAIN=new URL(SITE_ORIGIN).hostname
export const CONTENT_TYPE='post'
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
const text=(x,max)=>typeof x==='string'&&x.trim().length>0&&x.length<=max&&!/[\u0000]/.test(x)
const optionalText=(x,max)=>x===null||text(x,max)
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x)
const timestamp=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(x)&&Number.isFinite(Date.parse(x))
const exactKeys=(x,keys)=>object(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k))
const keys=['schema_version','site_code','domain','slug','content_type','version_id','version_no','title','summary','excerpt','language','published_at','updated_at','reading_time_minutes','listed','featured','robots_index','robots_follow','canonical_url','seo','author']
const seoKeys=['title','description','og_title','og_description','twitter_card']
const sourceKeys=['title','url','source_type','publisher','publication_date','verified_at']
const linkKeys=['label','path','relation_type']
const https=x=>typeof x==='string'&&safeEditorialHref(x)?.startsWith('https://')
const path=x=>typeof x==='string'&&/^\/[a-z0-9]+(?:[/-][a-z0-9]+)*$/.test(x)&&safeEditorialHref(x)===x
export function normalizeEditorialV1(row,{detail=false,now=Date.now()}={}){
 if(!exactKeys(row,detail?[...keys,'body','sources','internal_links']:keys))return null
 if(row.schema_version!=='1.0'||row.site_code!==SITE_CODE||row.domain!==SITE_DOMAIN||row.content_type!==CONTENT_TYPE||row.language!=='en')return null
 if(!validSlug(row.slug)||!uuid(row.version_id)||!Number.isSafeInteger(row.version_no)||row.version_no<1)return null
 if(!text(row.title,300)||!text(row.summary,1000)||!optionalText(row.excerpt,3000)||!optionalText(row.author,300))return null
 if(!timestamp(row.published_at)||Date.parse(row.published_at)>now||!timestamp(row.updated_at)||Date.parse(row.updated_at)<Date.parse(row.published_at))return null
 if(row.reading_time_minutes!==null&&(!Number.isSafeInteger(row.reading_time_minutes)||row.reading_time_minutes<0))return null
 if(!['listed','featured','robots_index','robots_follow'].every(k=>typeof row[k]==='boolean')||(!detail&&!row.listed))return null
 if(row.canonical_url!==SITE_ORIGIN+'/articles/'+row.slug)return null
 if(!exactKeys(row.seo,seoKeys)||!optionalText(row.seo.title,300)||!optionalText(row.seo.description,1000)||!optionalText(row.seo.og_title,300)||!optionalText(row.seo.og_description,1000)||![null,'summary','summary_large_image'].includes(row.seo.twitter_card))return null
 const out={slug:row.slug,versionId:row.version_id,versionNo:row.version_no,title:row.title,summary:row.summary,excerpt:row.excerpt,language:row.language,publishedAt:row.published_at,updatedAt:row.updated_at,readingTimeMinutes:row.reading_time_minutes,listed:row.listed,featured:row.featured,robotsIndex:row.listed&&row.robots_index,robotsFollow:row.robots_follow,canonicalUrl:row.canonical_url,author:row.author,seo:{title:row.seo.title,description:row.seo.description,ogTitle:row.seo.og_title,ogDescription:row.seo.og_description,twitterCard:row.seo.twitter_card}}
 if(!detail)return out
 if(!exactKeys(row.body,['format','markdown'])||row.body.format!=='markdown_v1'||!text(row.body.markdown,MAX_MARKDOWN))return null
 if(!Array.isArray(row.sources)||row.sources.length>500||!Array.isArray(row.internal_links)||row.internal_links.length>500)return null
 for(const s of row.sources){
  if(!exactKeys(s,sourceKeys)||!text(s.title,1000)||!https(s.url)||!text(s.source_type,64)||!optionalText(s.publisher,300))return null
  if(s.publication_date!==null&&(typeof s.publication_date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(s.publication_date)||!Number.isFinite(Date.parse(s.publication_date))))return null
  if(s.verified_at!==null&&!timestamp(s.verified_at))return null
 }
 for(const l of row.internal_links)if(!exactKeys(l,linkKeys)||!text(l.label,1000)||!path(l.path)||!text(l.relation_type,64))return null
 return {...out,body:{format:'markdown_v1',markdown:row.body.markdown},sources:row.sources.map(s=>({...s})),internalLinks:row.internal_links.map(l=>({...l}))}
}
export const LIST_RPC='fn_list_public_editorial_v1'
export const GET_RPC='fn_get_public_editorial_v1'
// invoke must be a reviewed server-side adapter for only the two owner RPCs.
// The SQL API receives exact site and domain. Never pass caller-selected scope.
// Transport failures or invalid results propagate, rather than masquerade as empty content.
export function createEditorialDelivery(invoke){
 if(typeof invoke!=='function')throw Error('Editorial RPC transport required')
 return {
  async list(){
   const out=[],seen=new Set(),versions=new Set(),limit=100,now=Date.now()
   for(let page=0;page<10;page++){
    const rows=await invoke(LIST_RPC,{p_site_code:SITE_CODE,p_domain:SITE_DOMAIN,p_content_type:CONTENT_TYPE,p_limit:limit,p_offset:page*limit})
    if(!Array.isArray(rows)||rows.length>limit)throw Error('Invalid editorial listing')
    for(const row of rows){
     const a=normalizeEditorialV1(row,{now})
     if(!a||seen.has(a.slug)||versions.has(a.versionId))throw Error('Invalid or ambiguous editorial listing')
     seen.add(a.slug);versions.add(a.versionId);out.push(a)
    }
    if(rows.length<limit)return out
   }
   throw Error('Editorial pagination limit exceeded')
  },
  async get(slug){
   if(!validSlug(slug))return null
   const row=await invoke(GET_RPC,{p_site_code:SITE_CODE,p_domain:SITE_DOMAIN,p_slug:slug})
   if(row===null)return null
   const a=normalizeEditorialV1(row,{detail:true})
   if(!a||a.slug!==slug)throw Error('Invalid editorial detail')
   return a
  }
 }
}
export function eligibleRelatedLinks(article,listed){
 const paths=new Set(listed.filter(a=>a.listed===true&&a.canonicalUrl===SITE_ORIGIN+'/articles/'+a.slug).map(a=>'/articles/'+a.slug))
 const seen=new Set()
 return article.internalLinks.filter(l=>{
  if(l.path==='/articles/'+article.slug||!paths.has(l.path)||seen.has(l.path))return false
  seen.add(l.path);return true
 })
}
