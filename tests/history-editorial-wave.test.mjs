import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {RELEASE_APPROVED} from '../lib/seo/policy.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const dir='docs/editorial/history-wave/'
const wave=JSON.parse(read(dir+'wave.v1.json'))
const reg=JSON.parse(read('docs/seo/editorial-research.v1.json'))
const time=JSON.parse(read('docs/editorial/time-wave/wave.v1.json'))
test('History wave preserves source registry and publication lock',()=>{
 assert.equal(RELEASE_APPROVED,false)
 assert.equal(wave.status,'DRAFTS_NOT_APPROVED_NOT_PUBLISHED')
 assert.deepEqual(wave.articles.map(a=>a.id),['A04','A05','A06'])
 const all=[...reg.sources,...time.supplemental_sources,...wave.supplemental_sources]
 const sources=new Map(all.map(s=>[s.id,s]))
 assert.equal(sources.size,all.length)
 for(const s of wave.supplemental_sources){
  assert.equal(new URL(s.url).protocol,'https:')
  assert.ok(s.review&&s.note)
  if(s.repository){assert.match(s.ref,/^[0-9a-f]{40}$/);assert.equal(s.url,'https://github.com/'+s.repository+'/blob/'+s.ref+'/'+s.path)}
 }
 for(const a of wave.articles){
  const brief=reg.articles.find(x=>x.id===a.id)
  assert.equal(a.slug,brief.slug);assert.equal(brief.topic,wave.topic);assert.equal(a.canonical_path,brief.canonical_path)
  assert.equal(a.status,'DRAFT_REVIEW_REQUIRED');assert.equal(a.published_at,null);assert.equal(a.author,null);assert.equal(a.keyword_metrics,'UNMEASURED')
  assert.equal(a.language,'en');assert.ok(a.seo_title&&a.description&&a.review_gate);assert.equal(a.file,a.slug+'.md')
  const md=read(dir+a.file);assert.ok(md.startsWith('# '+a.title+'\n'));assert.ok(md.includes('EDITORIAL DRAFT'));assert.ok(md.includes('synthetic'));assert.ok(md.split(/\s+/).length>600)
  for(const id of a.source_ids){assert.ok(sources.has(id));assert.ok(md.includes(sources.get(id).url),id)}
  for(const c of a.claims)for(const id of c.sources)assert.ok(a.source_ids.includes(id),id)
  for(const id of a.definitions)assert.ok(reg.glossary.some(x=>x.id===id))
  for(const id of a.evidence)assert.ok(reg.evidence.some(x=>x.id===id))
  for(const id of a.related)assert.ok(reg.articles.some(x=>x.id===id)&&id!==a.id)
 }
})
test('A04 synthetic acquisition and reception order differ',()=>{
 const f=wave.fixtures.A04;const by=k=>[...f.observations].sort((a,b)=>a[k]-b[k]).map(x=>x.id)
 assert.deepEqual(by('acquisition_ms'),f.acquisition_order)
 assert.deepEqual(by('reception_ms'),f.reception_order)
 assert.notDeepEqual(f.acquisition_order,f.reception_order)
 for(const e of f.observations)assert.equal(e.reception_ms-e.acquisition_ms,e.elapsed_ms)
})
function visibleAt(rows,subject,cutoff){
 return rows.filter(r=>r.subject===subject&&r.available_s<=cutoff).sort((a,b)=>b.available_s-a.available_s)[0]?.id??null
}
test('A05 historical visibility follows committed availability, not claimed knowledge time',()=>{
 const f=wave.fixtures.A05
 assert.equal(f.source_quality,'UNKNOWN');assert.ok(f.source_claim_s<f.import_s&&f.import_s<f.source_commit_s)
 const [v1,v2]=f.annotations
 assert.equal(v2.supersedes,v1.id);assert.equal(v2.subject,v1.subject);assert.equal(v2.event_s,v1.event_s)
 for(const q of f.queries)assert.equal(visibleAt(f.annotations,'marker',q.cutoff_s),q.expected)
 assert.equal(visibleAt(f.annotations,'marker',35),null)
 const backdated=[v1,{...v2,claimed_knowledge_s:1}]
 assert.equal(visibleAt(backdated,'marker',60),v1.id)
 assert.equal(visibleAt(backdated,'marker',80),v2.id)
 assert.equal(f.source_claim_s,0);assert.equal(f.source_quality,'UNKNOWN')
})
function graph(events,edges){
 const ids=new Set(events.map(e=>e.id))
 if(ids.size!==events.length)throw Error('duplicate id')
 const adjacency=new Map([...ids].map(id=>[id,[]]))
 for(const [a,b] of edges){if(!ids.has(a)||!ids.has(b))throw Error('unknown endpoint');adjacency.get(a).push(b)}
 const reachable=(from,to)=>{
  const seen=new Set(),pending=[...adjacency.get(from)]
  while(pending.length){const v=pending.pop();if(v===to)return true;if(!seen.has(v)){seen.add(v);pending.push(...adjacency.get(v))}}
  return false
 }
 for(const id of ids)if(reachable(id,id))throw Error('cycle')
 const validOrder=order=>order.length===ids.size&&new Set(order).size===ids.size&&order.every(id=>ids.has(id))&&edges.every(([a,b])=>order.indexOf(a)<order.indexOf(b))
 return {reachable,validOrder}
}
test('A06 Lamport counters respect dependencies, not the converse',()=>{
 const f=wave.fixtures.A06,g=graph(f.events,f.edges),byId=new Map(f.events.map(e=>[e.id,e]))
 for(const [a,b] of f.edges)assert.ok(byId.get(a).counter<byId.get(b).counter)
 const send=byId.get('a2'),recv=byId.get('b2'),prior=byId.get('b1')
 assert.equal(send.message,recv.message);assert.equal(recv.counter,Math.max(send.counter,prior.counter)+1)
 assert.equal(byId.get('a1').counter,1);assert.equal(send.counter,byId.get('a1').counter+1);assert.equal(prior.counter,1);assert.equal(byId.get('b3').counter,recv.counter+1)
 assert.ok(g.reachable('a1','b3'))
 assert.ok(!g.reachable('a2','b1')&&!g.reachable('b1','a2'))
 assert.ok(prior.counter<send.counter)
 for(const order of f.total_orders)assert.ok(g.validOrder(order))
 assert.deepEqual([...f.events].sort((a,b)=>a.counter-b.counter||a.process.localeCompare(b.process)).map(e=>e.id),f.total_orders[0])
 assert.ok(!g.validOrder(f.invalid_order))
 assert.ok(!g.validOrder(['a1','a1','a2','b2','b3']))
 assert.throws(()=>graph(f.events,[...f.edges,['b3','a1']]),/cycle/)
 assert.throws(()=>graph(f.events,[...f.edges,['a2','unknown']]),/unknown endpoint/)
 assert.throws(()=>graph([...f.events,f.events[0]],f.edges),/duplicate id/)
})
