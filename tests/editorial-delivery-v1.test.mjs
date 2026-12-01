import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {editorialFixtures} from './editorial-fixtures.mjs'
import {EditorialMarkdown,parseEditorialMarkdown,editorialLinks,safeEditorialHref} from '../lib/editorial/markdown-v1.mjs'
import {createEditorialDelivery,normalizeEditorialV1,eligibleRelatedLinks,LIST_RPC,GET_RPC} from '../lib/cms/editorial-v1.mjs'
import ArticleBody from '../components/ArticleBody.mjs'
import {articleMetadata,articleJsonLd,sitemapEntries,makeSeoPolicy,RELEASE_APPROVED} from '../lib/seo/policy.mjs'
const fixtures=editorialFixtures(),listed=fixtures.map(f=>normalizeEditorialV1(f.metadata)),locked=makeSeoPolicy(),future=makeSeoPolicy({releaseApproved:true,environment:'production',enableIndexing:'1'})
const count=(s,re)=>(s.match(re)??[]).length
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;')
test('Renderer source matches exact CMS-owned Git blob; no runtime network dependency',()=>{
 const bytes=readFileSync(new URL('../lib/editorial/markdown-v1.mjs',import.meta.url)),pin=JSON.parse(readFileSync(new URL('../lib/editorial/markdown-v1.pin.json',import.meta.url),'utf8'))
 const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')
 assert.equal(sha,pin.git_blob_sha1);assert.equal(pin.owner,'italiarobotica/italiarobotica')
})
test('All ten real review bodies round-trip through exact-shaped synthetic v1 detail; no dropped lines, tables, code or sources',()=>{
 assert.equal(fixtures.length,10)
 const expectedTables=[1,2,2,2,2,2,2,2,2,4],expectedCode=[1,1,1,0,0,0,1,1,0,0]
 for(let i=0;i<fixtures.length;i++){
  const f=fixtures[i],a=normalizeEditorialV1(f.detail,{detail:true});assert.ok(a,f.id)
  const md=a.body.markdown,b=parseEditorialMarkdown(md),lines=md.split('\n'),html=renderToStaticMarkup(createElement(ArticleBody,{article:a,listed}))
  assert.equal(md,f.item.draft_fields.body_markdown)
  assert.equal(createHash('sha256').update(md,'utf8').digest('hex'),f.item.body_sha256)
  assert.equal(a.sources.length,f.item.draft_fields.sources.length)
  assert.equal(a.internalLinks.length,f.item.draft_fields.internal_links.length)
  assert.equal(a.author,null);assert.equal(a.seo.title,f.item.draft_fields.seo.meta_title);assert.equal(a.seo.description,f.item.draft_fields.seo.meta_description)
  for(let n=0;n<lines.length;n++)if(lines[n].trim())assert.equal(b.filter(x=>x.start<=n&&n<x.end).length,1,f.id+' line '+n)
  const tables=b.filter(x=>x.type==='table'),code=b.filter(x=>x.type==='code')
  assert.equal(tables.length,expectedTables[i],f.id);assert.equal(code.length,expectedCode[i],f.id)
  assert.equal(count(html,/<table\b/g),expectedTables[i]);assert.equal(count(html,/<pre\b/g),expectedCode[i])
  assert.equal(count(html,/<tr\b/g),tables.reduce((n,t)=>n+t.rows.length+1,0))
  assert.equal(count(html,/<td\b/g),tables.reduce((n,t)=>n+t.rows.flat().length,0))
  for(const c of code)assert.ok(html.includes(esc(c.text)),f.id+' exact code/formula')
  assert.ok(html.includes('Research status:'));assert.ok(!html.includes('EDITORIAL DRAFT'));assert.ok(!html.includes('<h1'))
  const links=new Set(editorialLinks(md))
  for(const s of a.sources)assert.ok(links.has(safeEditorialHref(s.url)),f.id+' source '+s.url)
  assert.equal(eligibleRelatedLinks(a,listed).length,f.item.draft_fields.internal_links.length)
  for(const l of a.internalLinks)assert.ok(html.includes('href="'+l.path+'"'),f.id)
  assert.ok(!html.includes('<script'));assert.ok(!html.includes('<iframe'))
 }
})
test('Actual ABI list/detail asymmetry and exact site/domain/slug fail closed',async()=>{
 const f=fixtures[0],calls=[]
 const delivery=createEditorialDelivery(async (name,args)=>{calls.push({name,args});return name===LIST_RPC?fixtures.map(x=>x.metadata):f.detail})
 assert.equal((await delivery.list()).length,10)
 assert.equal((await delivery.get(f.metadata.slug)).versionId,f.metadata.version_id)
 assert.equal(await delivery.get('../bad'),null)
 assert.deepEqual(calls,[{name:LIST_RPC,args:{p_site_code:'robotchronograf',p_domain:'robotchronograf.org',p_content_type:'post',p_limit:100,p_offset:0}},{name:GET_RPC,args:{p_site_code:'robotchronograf',p_domain:'robotchronograf.org',p_slug:f.metadata.slug}}])
 assert.equal(normalizeEditorialV1(f.detail),null);assert.equal(normalizeEditorialV1(f.metadata,{detail:true}),null)
 const invalid=[{site_code:'other'},{domain:'other.example'},{schema_version:'2.0'},{content_type:'page'},{language:'it'},{version_id:'v1'},{version_no:0},{canonical_url:'https://other.example/articles/x'},{published_at:'2999-01-01T00:00:00Z'},{body:{format:'html',markdown:'x'}},{sources:[{...f.detail.sources[0],url:'javascript:alert(1)'}]},{sources:[{...f.detail.sources[0],notes:'PRIVATE'}]},{internal_links:[{label:'X',path:'//evil.example',relation_type:'related'}]},{visibility:'draft'}]
 for(const p of invalid)assert.equal(normalizeEditorialV1({...f.detail,...p},{detail:true}),null,JSON.stringify(p))
 await assert.rejects(()=>createEditorialDelivery(async()=>[f.metadata,f.metadata]).list(),/ambiguous/)
 await assert.rejects(()=>createEditorialDelivery(async()=>f.detail).get(fixtures[1].metadata.slug),/Invalid editorial detail/)
 await assert.rejects(()=>createEditorialDelivery(async()=>{throw Error('transport failed')}).list(),/transport failed/)
 assert.equal(await createEditorialDelivery(async()=>null).get(f.metadata.slug),null)
 const unlisted={...f.detail,listed:false}
 assert.equal(normalizeEditorialV1(unlisted,{detail:true}).robotsIndex,false)
 assert.equal(normalizeEditorialV1({...f.metadata,listed:false}),null)
})
test('Pagination returns every distinct metadata record, rejects duplicates across pages and never loads bodies',async()=>{
 const template=fixtures[0].metadata,rows=Array.from({length:101},(_,i)=>({...template,slug:'fixture-'+i,canonical_url:'https://robotchronograf.org/articles/fixture-'+i,version_id:'00000000-0000-4000-8000-'+String(i+1).padStart(12,'0')}))
 const calls=[];const d=createEditorialDelivery(async(name,args)=>{assert.equal(name,LIST_RPC);calls.push(args.p_offset);return rows.slice(args.p_offset,args.p_offset+args.p_limit)})
 const out=await d.list();assert.equal(out.length,101);assert.deepEqual(calls,[0,100]);assert.ok(out.every(a=>!('body' in a)))
 await assert.rejects(()=>createEditorialDelivery(async(name,args)=>args.p_offset===0?rows.slice(0,100):[rows[0]]).list(),/ambiguous/)
})
test('SEO overrides and publication timestamp preserved; no synthetic author, dateModified or index activation',()=>{
 assert.equal(RELEASE_APPROVED,false)
 for(const f of fixtures){
  const a=normalizeEditorialV1(f.detail,{detail:true}),m=articleMetadata(a,locked)
  assert.equal(m.title,f.detail.seo.title);assert.equal(m.description,f.detail.seo.description)
  assert.equal(m.openGraph.title,f.detail.seo.og_title);assert.equal(m.openGraph.description,f.detail.seo.og_description)
  assert.equal(m.twitter.card,f.detail.seo.twitter_card);assert.equal(m.alternates.canonical,f.detail.canonical_url)
  assert.equal(m.openGraph.publishedTime,f.detail.published_at);assert.deepEqual(m.robots,{index:false,follow:false})
  const ld=articleJsonLd(a);assert.equal(ld.headline,a.title);assert.equal(ld.datePublished,a.publishedAt);assert.equal(ld.dateModified,undefined);assert.equal(ld.author,undefined)
 }
 assert.deepEqual(sitemapEntries(locked,listed),[])
 assert.equal(sitemapEntries(future,listed).length,12)
 const a=normalizeEditorialV1({...fixtures[0].detail,seo:{title:null,description:null,og_title:null,og_description:null,twitter_card:null},author:'Fixture author'},{detail:true})
 assert.equal(a.author,'Fixture author');assert.equal(articleMetadata(a,locked).title,a.title)
})
test('Related links require eligible listed target; absolute same-origin body links cannot bypass filtering',()=>{
 const f=fixtures[0],a=normalizeEditorialV1(f.detail,{detail:true})
 assert.deepEqual(eligibleRelatedLinks(a,[]),[])
 const b={...a,body:{...a.body,markdown:'[private](/articles/private) [absolute](https://robotchronograf.org/articles/private)\n\n<script>alert(1)</script>\n\n[x](javascript:alert(1))'}}
 const html=renderToStaticMarkup(createElement(ArticleBody,{article:b,listed:[]}))
 assert.ok(!html.includes('href="/articles/private"'));assert.ok(!html.includes('href="https://robotchronograf.org/articles/private"'));assert.ok(!html.includes('<script'));assert.ok(!html.includes('javascript:'))
 assert.ok(!html.includes('Related published research'))
})
