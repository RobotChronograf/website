import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const json=p=>JSON.parse(read(p))
const root='docs/editorial/consolidation/'
const wavePaths=['time','history','intelligence','architecture'].map(w=>'docs/editorial/'+w+'-wave/wave.v1.json')
const sha256=s=>createHash('sha256').update(s,'utf8').digest('hex')
// Local review-only artifact, never a CMS API client or a second CMS.
export function buildReviewPacket(){
 const review=json(root+'launch-review.v1.json')
 if(review.status!=='EDITORIAL_REVIEW_CANDIDATE_NOT_APPROVED')throw Error('Unexpected review status')
 const registry=json('docs/seo/editorial-research.v1.json')
 const sources=new Map([...registry.sources,...wavePaths.flatMap(p=>json(p).supplemental_sources)].map(s=>[s.id,s]))
 return {status:'REVIEW_ONLY_NOT_API_PAYLOAD',site_code:review.site_code,domain:review.domain,language:review.language,approval_required:true,items:review.articles.map(a=>{
  const original=read(a.path)
  const prefix='# '+a.title+'\n\n> EDITORIAL DRAFT — not approved or published.\n\n'
  if(!original.startsWith(prefix)||a.status!=='REVIEW_CANDIDATE_NOT_PUBLICATION')throw Error('Unexpected draft '+a.id)
  const body=original.slice(prefix.length)
  if(!body.startsWith('> Research status:'))throw Error('Missing scientific scope '+a.id)
  return {id:a.id,status:a.status,body_source:a.path,source_sha256:sha256(original),body_sha256:sha256(body),author:null,published_at:null,scientific_owner_approval:a.scientific_owner_approval,editorial_approval:a.editorial_approval,rights_approval:a.rights_approval,
   draft_fields:{title:a.title,slug:a.slug,summary:a.summary,body_markdown:body,
    seo:{focus_keyword:a.focus_keyword,secondary_keywords:a.secondary_keywords,search_intent:a.search_intent,meta_title:a.seo_title,meta_description:a.meta_description,og_title:a.seo_title,og_description:a.meta_description,twitter_card:'summary'},
    publication:{slug:a.slug,canonical_url:a.canonical_url,featured:false,listed:false,robots_index:false,robots_follow:false},
    sources:a.source_ids.map((id,i)=>{const s=sources.get(id);if(!s)throw Error('Unregistered source '+id);return {title:s.title??s.path??s.repository??id,url:s.url,source_type:s.kind==='EXTERNAL_RESEARCH_PRIMARY'?'paper':s.kind==='EXTERNAL_STANDARD'?'official':'documentation',notes:(s.review??'registered')+' — '+s.note,sort_order:i}}),
    internal_links:a.internal_links.map(({label,path,relation_type,sort_order})=>({label,path,relation_type,sort_order}))},
   transfer_notes:['Not an approved or callable API payload. Preserve Markdown exactly after removing only the external H1 and draft marker; scope notice retained.','Source verified_at and publication dates are deliberately not asserted; confirm CMS default-time semantics.','Internal links are planned; expose only when targets pass actual delivery eligibility.']}
 })}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)process.stdout.write(JSON.stringify(buildReviewPacket(),null,2)+'\n')
