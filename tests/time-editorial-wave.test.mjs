import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {RELEASE_APPROVED} from '../lib/seo/policy.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const dir='docs/editorial/time-wave/'
const wave=JSON.parse(read(dir+'wave.v1.json'))
const reg=JSON.parse(read('docs/seo/editorial-research.v1.json'))
test('Time wave is review-only and links to registered sources and slugs',()=>{
 assert.equal(RELEASE_APPROVED,false)
 assert.equal(wave.status,'DRAFTS_NOT_APPROVED_NOT_PUBLISHED')
 assert.deepEqual(wave.articles.map(a=>a.id),['A01','A02','A03'])
 const sources=new Map([...reg.sources,...wave.supplemental_sources].map(s=>[s.id,s]))
 assert.equal(sources.size,reg.sources.length+wave.supplemental_sources.length)
 for(const a of wave.articles){
  const brief=reg.articles.find(x=>x.id===a.id)
  assert.equal(brief.slug,a.slug);assert.equal(brief.topic,wave.topic);assert.equal(brief.canonical_path,a.canonical_path)
  assert.equal(a.status,'DRAFT_REVIEW_REQUIRED');assert.equal(a.published_at,null);assert.equal(a.author,null);assert.equal(a.keyword_metrics,'UNMEASURED')
  assert.equal(a.language,'en');assert.ok(a.seo_title&&a.description&&a.review_gate)
  assert.equal(a.file,a.slug+'.md')
  const md=read(dir+a.file);assert.ok(md.startsWith('# '+a.title+'\n'));assert.ok(md.includes('EDITORIAL DRAFT'));assert.ok(md.includes('synthetic'));assert.ok(md.split(/\s+/).length>500)
  for(const id of a.source_ids){assert.ok(sources.has(id));assert.ok(md.includes(sources.get(id).url),id)}
  for(const c of a.claims)for(const id of c.sources)assert.ok(a.source_ids.includes(id),id)
  for(const id of a.definitions)assert.ok(reg.glossary.some(x=>x.id===id))
  for(const id of a.evidence)assert.ok(reg.evidence.some(x=>x.id===id))
  for(const id of a.related)assert.ok(reg.articles.some(x=>x.id===id)&&id!==a.id)
 }
})
test('A01 synthetic exchange proves ambiguity and drift arithmetic',()=>{
 const f=wave.fixtures.A01;const [t1,t2,t3,t4]=f.timestamps_ms
 assert.equal(((t2-t1)+(t3-t4))/2,f.offset_estimate_ms)
 assert.equal((t4-t1)-(t3-t2),f.delay_ms)
 assert.equal(t2,t1+f.forward_ms+f.alternate_true_offset_ms)
 assert.equal(t4,t3-f.alternate_true_offset_ms+f.reverse_ms)
 assert.equal(f.forward_ms+f.reverse_ms,f.delay_ms)
 assert.equal(f.drift_ppm*f.elapsed_s/1000,f.drift_ms)
})
test('A02 exact article snippet rejects regression and expires at the budget',()=>{
 const f=wave.fixtures.A02
 assert.equal(f.wall_ms[1]-f.wall_ms[0],f.wall_delta_ms)
 assert.equal(f.monotonic_ms[1]-f.monotonic_ms[0],f.monotonic_delta_ms)
 const md=read(dir+'monotonic-vs-wall-clock-in-robotics.md')
 const code=md.match(/\x60\x60\x60js\n([\s\S]*?)\n\x60\x60\x60/)[1]
 const expired=runInNewContext(code+'\nexpired')
 assert.equal(expired(...f.monotonic_ms,f.budget_ms),true)
 assert.equal(expired(5000,5099,100),false)
 assert.throws(()=>expired(5000,4999,100),{name:'RangeError'})
 assert.throws(()=>expired(5000,5100,-1),{name:'RangeError'})
 assert.throws(()=>expired(5000,Infinity,100),{name:'RangeError'})
})
test('A03 independent uncertainty example and overlapping hard bounds',()=>{
 const f=wave.fixtures.A03
 assert.equal(Math.hypot(...f.components_us),f.combined_us)
 assert.equal(f.k*f.combined_us,f.expanded_us)
 assert.ok(Math.abs(f.quantization_step_us/Math.sqrt(12)-f.rounding_standard_us)<1e-12)
 const [a,b]=f.hard_intervals_us;assert.ok(a[1]>=b[0]&&b[1]>=a[0])
})
