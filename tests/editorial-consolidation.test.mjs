import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {RELEASE_APPROVED} from '../lib/seo/policy.mjs'
import {buildReviewPacket} from '../tools/build-editorial-review-packet.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const json=p=>JSON.parse(read(p))
const review=json('docs/editorial/consolidation/launch-review.v1.json')
const registry=json('docs/seo/editorial-research.v1.json')
const waves=['time','history','intelligence','architecture'].map(w=>json('docs/editorial/'+w+'-wave/wave.v1.json'))
const all=[...registry.sources,...waves.flatMap(w=>w.supplemental_sources)]
const sources=new Map(all.map(s=>[s.id,s]))
const byId=new Map(review.articles.map(a=>[a.id,a]))
test('Consolidated corpus preserves ten distinct article intents and complete source mapping',()=>{
 assert.equal(RELEASE_APPROVED,false);assert.equal(review.status,'EDITORIAL_REVIEW_CANDIDATE_NOT_APPROVED')
 assert.equal(sources.size,75);assert.equal(sources.size,all.length);assert.equal(review.source_registry.count,sources.size)
 assert.deepEqual([...byId.keys()].sort(),registry.articles.map(a=>a.id).sort())
 for(const key of ['slug','canonical_url','title','seo_title','focus_keyword','meta_description'])assert.equal(new Set(review.articles.map(a=>a[key])).size,10,key)
 for(const a of review.articles){
  const plan=registry.articles.find(x=>x.id===a.id),previous=waves.flatMap(w=>w.articles).find(x=>x.id===a.id)
  assert.equal(a.slug,plan.slug);assert.equal(a.topic,plan.topic);assert.equal(a.focus_keyword,plan.primary_keyword);assert.deepEqual(a.source_ids,previous.source_ids)
  assert.equal(a.canonical_url,'https://robotchronograf.org'+plan.canonical_path)
  assert.ok(a.seo_title.length>=40&&a.seo_title.length<=65);assert.ok(a.meta_description.length>=100&&a.meta_description.length<=160)
  assert.equal(a.author,null);assert.equal(a.published_at,null);assert.equal(a.keyword_metrics,'UNMEASURED')
  assert.equal(a.scientific_owner_approval,'PENDING');assert.equal(a.editorial_approval,'PENDING');assert.equal(a.rights_approval,'PENDING')
  const md=read(a.path);const body=md.split('## Primary sources and project references')[0]
  assert.ok(md.startsWith('# '+a.title+'\n\n> EDITORIAL DRAFT — not approved or published.\n\n> Research status:'))
  assert.ok(!/\[((?:[IPE]\d{2})[^\]\n]*)\](?!\()/g.test(body),a.id)
  assert.ok(!/^Related planned |^Next in the Time series:/m.test(body))
  for(const id of a.source_ids){assert.ok(sources.has(id));assert.ok(md.includes(sources.get(id).url),id)}
  for(const m of body.matchAll(/\[([IPE]\d{2})\]\(([^)]+)\)/g)){
   assert.ok(a.source_ids.includes(m[1]));assert.equal(m[2],review.source_registry.alternates[m[1]]?.url??sources.get(m[1]).url)
  }
  for(const claim of a.claims)assert.ok(claim.sources.every(id=>a.source_ids.includes(id)))
 }
})
test('Pillar navigation is reciprocal, local and planned only',()=>{
 assert.equal(byId.get('A10').internal_links.length,9)
 for(const a of review.articles){
  assert.equal(new Set(a.internal_links.map(x=>x.target)).size,a.internal_links.length)
  if(a.id!=='A10')assert.ok(a.internal_links.some(x=>x.target==='A10'))
  for(const l of a.internal_links){assert.notEqual(l.target,a.id);assert.equal(l.path,byId.get(l.target).canonical_path);assert.equal(l.label,byId.get(l.target).title);assert.equal(l.relation_type,'related');assert.equal(l.activation,'ONLY_IF_TARGET_PUBLISHED_AND_ELIGIBLE')}
 }
})
test('Offline review packet preserves Markdown and never approves or exposes publication',()=>{
 const packet=buildReviewPacket();assert.equal(packet.status,'REVIEW_ONLY_NOT_API_PAYLOAD');assert.equal(packet.approval_required,true);assert.equal(packet.items.length,10)
 assert.deepEqual(buildReviewPacket(),packet)
 const digest=s=>createHash('sha256').update(s,'utf8').digest('hex')
 for(const e of packet.items){
  const a=byId.get(e.id),original=read(a.path),prefix='# '+a.title+'\n\n> EDITORIAL DRAFT — not approved or published.\n\n',f=e.draft_fields
  assert.equal(e.source_sha256,digest(original));assert.equal(f.body_markdown,original.slice(prefix.length));assert.equal(e.body_sha256,digest(f.body_markdown))
  assert.ok(f.body_markdown.startsWith('> Research status:'))
  assert.ok(/^\|/m.test(f.body_markdown),a.id)
  if(['A02','A07'].includes(e.id))assert.ok(/^\x60\x60\x60js$/m.test(f.body_markdown),e.id)
  assert.equal(f.seo.meta_title,a.seo_title);assert.equal(f.seo.meta_description,a.meta_description)
  assert.equal(f.publication.canonical_url,a.canonical_url)
  for(const key of ['listed','robots_index','robots_follow','featured'])assert.equal(f.publication[key],false)
  assert.equal(e.author,null);assert.equal(e.published_at,null)
  assert.equal(f.sources.length,a.source_ids.length);assert.ok(f.sources.every(s=>!('verified_at' in s)&&!('publication_date' in s)))
  assert.deepEqual(f.internal_links,a.internal_links.map(({label,path,relation_type,sort_order})=>({label,path,relation_type,sort_order})))
 }
})
