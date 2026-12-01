import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {RELEASE_APPROVED} from '../lib/seo/policy.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const reg=JSON.parse(read('docs/seo/editorial-research.v1.json'))
const waves=['time','history','intelligence','architecture'].map(w=>JSON.parse(read('docs/editorial/'+w+'-wave/wave.v1.json')))
const wave=waves[3],a=wave.articles[0]
test('All ten editorial drafts are present, review-only and source linked',()=>{
 assert.equal(RELEASE_APPROVED,false)
 const planned=new Map(reg.articles.map(x=>[x.id,x]))
 const all=[...reg.sources,...waves.flatMap(w=>w.supplemental_sources)]
 const sources=new Map(all.map(s=>[s.id,s]));assert.equal(sources.size,all.length)
 const entries=waves.flatMap(w=>w.articles)
 assert.deepEqual(entries.map(a=>a.id).sort(),[...planned.keys()].sort())
 assert.equal(new Set(entries.map(a=>a.slug)).size,10)
 for(const w of waves){assert.equal(w.status,'DRAFTS_NOT_APPROVED_NOT_PUBLISHED')
 for(const e of w.articles){assert.equal(e.slug,planned.get(e.id).slug);assert.equal(e.canonical_path,planned.get(e.id).canonical_path);assert.equal(w.topic,planned.get(e.id).topic);assert.equal(e.status,'DRAFT_REVIEW_REQUIRED');assert.equal(e.published_at,null);assert.equal(e.author,null);assert.equal(e.keyword_metrics,'UNMEASURED');assert.equal(e.language,'en');assert.ok(e.source_ids.every(id=>sources.has(id)))}}
 assert.equal(a.id,'A10')
 const md=read('docs/editorial/architecture-wave/'+a.file)
 assert.ok(md.startsWith('# '+a.title+'\n'));assert.ok(md.includes('EDITORIAL DRAFT'));assert.ok(md.includes('synthetic'))
 for(const id of a.source_ids)assert.ok(md.includes(sources.get(id).url),id)
 for(const c of a.claims)for(const id of c.sources)assert.ok(a.source_ids.includes(id))
 for(const id of a.definitions)assert.ok(reg.glossary.some(x=>x.id===id))
 for(const id of a.evidence)assert.ok(reg.evidence.some(x=>x.id===id))
 for(const s of wave.supplemental_sources){assert.ok(s.review&&s.note);assert.equal(new URL(s.url).protocol,'https:');if(s.path){assert.match(s.ref,/^[0-9a-f]{40}$/);assert.equal(s.url,'https://github.com/'+s.repository+'/blob/'+s.ref+'/'+s.path.split('/').map(encodeURIComponent).join('/'))}}
 assert.equal(wave.supplemental_sources.filter(s=>s.page_count).reduce((n,s)=>n+s.page_count,0),10)
 for(const c of wave.historical_reconciliation){assert.equal(c.status,'OPEN_OWNER_REVIEW');assert.ok(c.sources.every(id=>sources.has(id)))}
})
const digest=s=>createHash('sha256').update(s,'utf8').digest('hex')
// Editorial illustration only: no canonical serialization, clock, issuer or durable store.
function resolve(rows,ref){
 if(typeof ref.namespace!=='string'||!ref.namespace||typeof ref.handle!=='string'||! /^[1-9][0-9]{0,19}$/.test(ref.handle)||BigInt(ref.handle)>18446744073709551615n)return null
 const found=rows.filter(r=>r.namespace===ref.namespace&&r.handle===ref.handle)
 if(found.length!==1||digest(found[0].bytes)!==ref.digest)return null
 return found[0].bytes
}
test('A10 opaque handles are namespaced and commitments are checked',()=>{
 const f=wave.fixtures.A10,rows=f.anchors,[x,y]=rows
 const ref=r=>({namespace:r.namespace,handle:r.handle,digest:digest(r.bytes)})
 assert.equal(x.handle,y.handle);assert.notEqual(x.namespace,y.namespace)
 assert.equal(resolve(rows,ref(x)),x.bytes);assert.equal(resolve(rows,ref(y)),y.bytes)
 assert.equal(resolve(rows,{...ref(x),namespace:y.namespace}),null)
 assert.equal(resolve(rows,{...ref(x),handle:'0'}),null)
 assert.equal(resolve(rows,{...ref(x),handle:'18446744073709551616'}),null)
 assert.equal(resolve(rows,{...ref(x),digest:digest('altered')}),null)
 assert.equal(resolve([...rows,x],ref(x)),null)
 assert.equal(f.cross_domain_order,'UNRESOLVED')
})
