import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {RELEASE_APPROVED} from '../lib/seo/policy.mjs'
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
const r=JSON.parse(read('docs/seo/editorial-research.v1.json'))
const unique=(rows,key)=>{const a=rows.map(x=>x[key]);assert.equal(new Set(a).size,a.length);return new Set(a)}
test('Editorial register contains traceable research only',()=>{
 assert.equal(r.status,'RESEARCH_CANDIDATE_NOT_PUBLICATION')
 assert.equal(RELEASE_APPROVED,false)
 const sources=unique(r.sources,'id'),terms=unique(r.glossary,'id'),evidence=unique(r.evidence,'id'),articles=unique(r.articles,'id')
 unique(r.articles,'slug');unique(r.articles,'primary_keyword');unique(r.conflicts,'id')
 const links=(ids,allowed)=>{assert.ok(Array.isArray(ids)&&ids.length);for(const id of ids)assert.ok(allowed.has(id),id)}
 for(const s of r.sources){
  assert.equal(new URL(s.url).protocol,'https:');assert.ok(s.review&&s.note)
  if(s.repository){assert.match(s.ref,/^[0-9a-f]{40}$/);if(s.path)assert.equal(s.url,'https://github.com/'+s.repository+'/blob/'+s.ref+'/'+s.path)}
 }
 for(const t of r.glossary){links(t.sources,sources);assert.ok(t.owner&&t.maturity&&t.definition&&t.limit)}
 for(const e of r.evidence){links(e.sources,sources);assert.ok(e.classification&&e.claim&&e.limit)}
 for(const c of r.conflicts){links(c.sources,sources);assert.ok(c.issue&&c.disposition&&c.action)}
 assert.equal(r.articles.length,10)
 const baseline=read('docs/seo/CHWEB-0.4A.1.md')
 const expected=[...baseline.matchAll(/^\| ([a-z0-9-]+) \| [^|]+ \| (time|history|intelligence) \|/gm)].map(m=>[m[1],m[2]]).sort()
 assert.deepEqual(r.articles.map(a=>[a.slug,a.topic]).sort(),expected)
 for(const a of r.articles){
  assert.equal(a.canonical_path,'/articles/'+a.slug);assert.equal(a.publication_status,'RESEARCH_BRIEF_ONLY')
  assert.equal(a.keyword_metrics.status,'UNMEASURED');assert.equal(a.keyword_metrics.volume,null);assert.equal(a.keyword_metrics.difficulty,null)
  links(a.sources,sources);links(a.terms,terms);links(a.evidence,evidence);links(a.related,articles)
  assert.ok(!a.related.includes(a.id));assert.ok(a.question&&a.contribution&&a.gate)
 }
})
