import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {RELEASE_APPROVED} from '../lib/seo/policy.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const dir='docs/editorial/intelligence-wave/'
const wave=JSON.parse(read(dir+'wave.v1.json'))
const reg=JSON.parse(read('docs/seo/editorial-research.v1.json'))
const time=JSON.parse(read('docs/editorial/time-wave/wave.v1.json'))
const history=JSON.parse(read('docs/editorial/history-wave/wave.v1.json'))
test('Intelligence wave is review-only and links to the existing registry',()=>{
 assert.equal(RELEASE_APPROVED,false)
 assert.equal(wave.status,'DRAFTS_NOT_APPROVED_NOT_PUBLISHED')
 assert.deepEqual(wave.articles.map(a=>a.id),['A07','A08','A09'])
 const all=[...reg.sources,...time.supplemental_sources,...history.supplemental_sources,...wave.supplemental_sources]
 const sources=new Map(all.map(s=>[s.id,s]))
 assert.equal(sources.size,all.length)
 for(const s of wave.supplemental_sources){
  assert.equal(new URL(s.url).protocol,'https:');assert.ok(s.review&&s.note)
  if(s.repository){assert.match(s.ref,/^[0-9a-f]{40}$/);if(s.path)assert.equal(s.url,'https://github.com/'+s.repository+'/blob/'+s.ref+'/'+s.path)}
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
test('A07 exact article snippet checks the original observation window',()=>{
 const f=wave.fixtures.A07
 assert.equal(f.capture_estimate_ms-f.hard_error_bound_ms,f.earliest_capture_ms)
 assert.equal(f.result_ready_ms-f.inference_start_ms,f.inference_duration_ms)
 assert.equal(f.first_check_ms-f.result_ready_ms,f.first_result_age_ms)
 assert.equal(f.later_use_ms-f.result_ready_ms,f.later_result_age_ms)
 assert.equal(f.first_check_ms-f.earliest_capture_ms,f.first_upper_observation_age_ms)
 assert.equal(f.later_use_ms-f.earliest_capture_ms,f.later_upper_observation_age_ms)
 assert.equal(Math.min(f.earliest_capture_ms+f.max_age_ms,f.work_deadline_ms),f.exclusive_expiry_ms)
 const md=read(dir+'temporal-reasoning-in-embodied-ai.md')
 const code=md.match(/\x60\x60\x60js\n([\s\S]*?)\n\x60\x60\x60/)[1]
 const within=runInNewContext(code+'\nwithinTimeWindow')
 const input={earliestCaptureMs:f.earliest_capture_ms,nowMs:f.first_check_ms,maxAgeMs:f.max_age_ms,workDeadlineMs:f.work_deadline_ms,comparable:true}
 assert.equal(within(input),true)
 assert.equal(within({...input,nowMs:f.exclusive_expiry_ms-1}),true)
 assert.equal(within({...input,nowMs:f.exclusive_expiry_ms}),false)
 assert.equal(within({...input,nowMs:f.later_use_ms}),false)
 assert.equal(within({...input,comparable:false}),false)
 assert.equal(within({...input,nowMs:994}),false)
 assert.equal(within({...input,workDeadlineMs:f.first_check_ms}),false)
 assert.equal(within({...input,maxAgeMs:0}),false)
 assert.equal(within({...input,earliestCaptureMs:Number.MAX_SAFE_INTEGER,nowMs:Number.MAX_SAFE_INTEGER}),false)
})
const digest=text=>createHash('sha256').update(text,'utf8').digest('hex')
// Editorial fixture only: one linear annotation sequence; no real storage/authority.
function projection(source,rows,available){
 if(available!==true)return {status:'EVIDENCE_UNAVAILABLE',source:null,assessment:null}
 let prior=null;const ids=new Set()
 for(const row of rows){
  if(ids.has(row.id)||row.source_id!==source.id||row.commitment!==digest(source.bytes)||row.supersedes!==(prior?.id??null)||(prior&&row.subject!==prior.subject))throw Error('invalid lineage')
  ids.add(row.id);prior=row
 }
 return {status:'FIXTURE_ONLY',source:source.bytes,assessment:prior?.id??null}
}
test('A08 revision changes the derived assessment but not source evidence',()=>{
 const f=wave.fixtures.A08,original=f.source.bytes,commitment=digest(original)
 const rows=f.annotations.map(row=>({...row,commitment}))
 assert.equal(f.source.classification,'SYNTHETIC_UNVERIFIED')
 assert.equal(projection(f.source,rows.slice(0,1),true).assessment,'assessment-v1')
 const p=projection(f.source,rows,true)
 assert.equal(p.assessment,f.expected_current);assert.equal(p.source,original)
 assert.equal(digest(f.source.bytes),commitment);assert.equal(rows[1].status,'UNRESOLVED')
 assert.deepEqual(projection(f.source,rows,true),p)
 assert.deepEqual(projection(f.source,rows,false),{status:f.unavailable_result,source:null,assessment:null})
 assert.throws(()=>projection({...f.source,bytes:original+' changed'},rows,true),/invalid lineage/)
 assert.throws(()=>projection(f.source,[rows[0],{...rows[1],subject:'other'}],true),/invalid lineage/)
 assert.throws(()=>projection(f.source,[rows[0],{...rows[1],supersedes:null}],true),/invalid lineage/)
 assert.throws(()=>projection(f.source,[rows[0],{...rows[1],id:rows[0].id}],true),/invalid lineage/)
})
// Comparisons in a synthetic fixture; flags are assumptions, not verification.
function review(current,c){
 const claimed={...current,...c.patch}
 const eligible=c.verified_fixture===true&&c.authority_available_fixture===true&&['REBOOT','RESTORE'].includes(c.kind)&&Object.keys(current).every(k=>claimed[k]===current[k])
 return {disposition:eligible?'ELIGIBLE_FOR_FURTHER_REVIEW':'HOLD',effect_authorized:false}
}
test('A09 synthetic continuity checks cannot grant authority',()=>{
 const f=wave.fixtures.A09
 assert.equal(f.cases.length,7)
 for(const c of f.cases)assert.deepEqual(review(f.current,c),{disposition:c.expected,effect_authorized:false},c.id)
 const old=f.cases.find(c=>c.id==='unassociated_body')
 assert.equal(old.patch.source_root,undefined)
 assert.equal(review(f.current,old).disposition,'HOLD')
 assert.equal(review(f.current,{kind:'FORK',patch:{},verified_fixture:true,authority_available_fixture:true}).effect_authorized,false)
})
