import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {trustPages,getTrustPage,approvedTrustPaths} from '../lib/editorial/trust.mjs'
import {makeSeoPolicy,trustPageMetadata,trustPageJsonLd,sitemapEntries,RELEASE_APPROVED} from '../lib/seo/policy.mjs'
const locked=makeSeoPolicy()
const hypothetical=makeSeoPolicy({releaseApproved:true,environment:'production',enableIndexing:'1'})
const paths=['/about','/authors/pasquale-ranieri','/research-methodology','/editorial-policy','/research-status']
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
test('Trust copy covers five routes and remains unapproved',()=>{
 assert.equal(RELEASE_APPROVED,false)
 assert.deepEqual(trustPages.map(p=>p.path),paths)
 assert.equal(getTrustPage('/unknown'),null)
 assert.equal(new Set(trustPages.map(p=>p.title)).size,5)
 assert.equal(new Set(trustPages.map(p=>p.description)).size,5)
 assert.deepEqual(approvedTrustPaths(),[])
 assert.deepEqual(approvedTrustPaths([{...trustPages[0],approved:true},trustPages[1]]),['/about'])
 for(const p of trustPages){
  assert.equal(p.approved,false)
  assert.ok(p.title&&p.description&&p.lead&&p.sections.length>=3)
  assert.ok(read('app'+p.path+'/page.jsx').includes("getTrustPage('"+p.path+"')"))
  assert.equal(new Set(p.related).size,4)
  assert.ok(p.related.every(x=>x!==p.path&&getTrustPage(x)))
  for(const s of p.sections){
   assert.ok(s.heading&&s.paragraphs.length)
   for(const r of s.references??[]){assert.ok(r.label);assert.equal(new URL(r.href).protocol,'https:')}
   for(const e of s.statuses??[]){assert.ok(e.label&&e.classification&&e.summary&&e.limit&&e.references.length);for(const r of e.references)assert.equal(new URL(r.href).protocol,'https:')}
  }
 }
})
test('Trust pages are excluded from sitemap and indexable metadata until explicit approval',()=>{
 for(const p of trustPages){
  for(const policy of [locked,hypothetical]){
   const m=trustPageMetadata(p,policy)
   assert.equal(m.alternates.canonical,'https://robotchronograf.org'+p.path)
   assert.deepEqual(m.robots,{index:false,follow:false})
   assert.equal(trustPageJsonLd(p,policy)['@type'],'WebPage')
  }
  assert.deepEqual(trustPageMetadata({...p,approved:true},locked).robots,{index:false,follow:false})
  assert.deepEqual(trustPageMetadata({...p,approved:true},hypothetical).robots,{index:true,follow:true})
 }
 assert.deepEqual(sitemapEntries(locked),[])
 assert.deepEqual(sitemapEntries(hypothetical).map(e=>e.url),['https://robotchronograf.org/'])
})
test('Historical attribution and future profile markup do not assign article authors or credentials',()=>{
 const p=getTrustPage('/authors/pasquale-ranieri')
 assert.equal(p.person.name,'Pasquale Ranieri')
 assert.ok(p.sections[0].references.some(r=>r.href.endsWith('/pyproject.toml')))
 assert.ok(p.sections[0].references.some(r=>r.href.endsWith('/Chronograf%20white-paper.pdf')))
 assert.equal(trustPageJsonLd(p,hypothetical).mainEntity,undefined)
 const profile=trustPageJsonLd({...p,approved:true},hypothetical)
 assert.equal(profile['@type'],'ProfilePage')
 assert.equal(profile.mainEntity['@type'],'Person')
 assert.equal(profile.mainEntity.name,p.person.name)
 assert.deepEqual(Object.keys(profile.mainEntity).sort(),['@id','@type','description','name','url'])
 assert.equal(profile.hasPart,undefined)
 assert.equal(profile.dateCreated,undefined)
 assert.equal(profile.dateModified,undefined)
 assert.equal(trustPageJsonLd({...trustPages[0],approved:true},hypothetical)['@type'],'AboutPage')
 const review=JSON.parse(read('docs/editorial/consolidation/launch-review.v1.json'))
 assert.ok(review.articles.every(a=>a.author===null&&a.published_at===null))
 const policy=getTrustPage('/editorial-policy')
 assert.ok(policy.sections.some(s=>s.paragraphs.some(t=>t.includes('prepared with AI assistance'))))
})
test('Evidence classification retains specific limits and no live monitor claim',()=>{
 const method=getTrustPage('/research-methodology')
 const research=getTrustPage('/research-status')
 const m=method.sections.flatMap(s=>s.statuses??[]),r=research.sections.flatMap(s=>s.statuses??[])
 assert.equal(m.length,7);assert.equal(r.length,8)
 assert.ok(m.some(e=>e.classification==='MEASUREMENT REQUIREMENT'&&e.limit.includes('does not claim')))
 assert.ok(r.some(e=>e.classification==='REAL OS CI / OPERATOR REPORT'&&e.limit.includes('No raw host-log review')))
 assert.ok(r.some(e=>e.label==='RGC-16 web snapshot'&&e.limit.includes('Not a signed certificate')))
 const home=read('components/home/Architecture.jsx')
 for(const code of ['0x1101','0x2201','0xF000','0xF103'])assert.ok(home.includes(code))
 assert.ok(!home.includes('COMPUTING (+12ms)'))
 assert.ok(home.includes('no live runtime connection'))
})
