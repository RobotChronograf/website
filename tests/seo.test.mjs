import test from 'node:test'
import assert from 'node:assert/strict'
import {makeSeoPolicy,currentSeoPolicy,robotsMeta,robotsRules,canonicalUrl,pageMetadata,articleMetadata,indexableArticles,sitemapEntries,siteJsonLd,breadcrumbJsonLd,articleJsonLd,safeJsonLd,RELEASE_APPROVED} from '../lib/seo/policy.mjs'
import {topics,getTopic} from '../lib/editorial/topics.mjs'
import {eligiblePublication,SITE_CODE,SITE_ORIGIN} from '../lib/cms/delivery.mjs'
const now=Date.parse('2026-11-29T00:00:00Z')
const locked=makeSeoPolicy()
const hypothetical=makeSeoPolicy({releaseApproved:true,environment:'production',enableIndexing:'1'})
const raw={siteCode:SITE_CODE,domain:'robotchronograf.org',siteActive:true,domainActive:true,status:'published',visibility:'public',versionId:'v1',publishedVersionId:'v1',slug:'fixture-only',title:'Fixture',summary:'Testing only',publishedAt:'2020-01-01T00:00:00Z',listed:true,robotsIndex:true,robotsFollow:true,canonicalUrl:SITE_ORIGIN+'/articles/fixture-only',blocks:[{type:'paragraph',text:'test'}]}
const fixture=eligiblePublication(raw,{now})
test('Release lock is fail-closed even if environment requests activation',()=>{
 assert.equal(RELEASE_APPROVED,false);assert.equal(currentSeoPolicy().indexing,false)
 for(const args of [{},{environment:'production',enableIndexing:'1'},{releaseApproved:true,environment:'preview',enableIndexing:'1'},{releaseApproved:true,environment:'development',enableIndexing:'1'},{releaseApproved:true,environment:'production',enableIndexing:'true'},{releaseApproved:true,enableIndexing:'1'}])assert.equal(makeSeoPolicy(args).indexing,false)
 assert.equal(hypothetical.indexing,true)
 assert.deepEqual(robotsMeta(locked),{index:false,follow:false});assert.deepEqual(robotsRules(locked),{rules:{userAgent:'*',disallow:'/'}})
 assert.equal(robotsRules(hypothetical).sitemap,SITE_ORIGIN+'/sitemap.xml')
})
test('Canonical is fixed to the site; reject noncanonical paths and aliases',()=>{
 assert.equal(canonicalUrl('/'),SITE_ORIGIN+'/');assert.equal(canonicalUrl('/topics/time'),SITE_ORIGIN+'/topics/time')
 for(const path of ['https://other.example','//evil.example','/../articles','/topics/time?x=1','/topics/time#x','/topics/time/','/topics/%2Fbad','/TOPICS'])assert.throws(()=>canonicalUrl(path))
 const metadata=pageMetadata({path:'/topics/time',title:'Time',description:'Preview',index:false},hypothetical)
 assert.equal(metadata.alternates.canonical,SITE_ORIGIN+'/topics/time');assert.deepEqual(metadata.robots,{index:false,follow:false})
})
test('Sitemap locked empty; hypothetical release includes only eligible listed/indexable normalized articles and approved hubs',()=>{
 assert.deepEqual(sitemapEntries(locked,[fixture],now),[])
 const bad=[null,{...fixture,robotsIndex:false},{...fixture,canonicalUrl:'https://other.example/articles/fixture-only'},{...fixture,publishedAt:'2999-01-01'}]
 for(const row of bad)assert.equal(indexableArticles([row],now).length,0)
 assert.equal(indexableArticles([fixture,fixture],now).length,0)
 const notListed=eligiblePublication({...raw,listed:false},{now,forList:true});assert.equal(notListed,null)
 assert.deepEqual(sitemapEntries(hypothetical,[fixture],now).map(a=>a.url),[SITE_ORIGIN+'/',SITE_ORIGIN+'/articles',fixture.canonicalUrl])
 assert.deepEqual(sitemapEntries(hypothetical,[],now).map(a=>a.url),[SITE_ORIGIN+'/'])
 assert.equal(topics.length,3);assert.equal(getTopic('unknown'),null);assert.ok(topics.every(t=>t.approved===false))
})
test('Article metadata never invents dates, foreign canonicals or index permissions',()=>{
 assert.deepEqual(articleMetadata(fixture,locked,now).robots,{index:false,follow:false})
 assert.deepEqual(articleMetadata({...fixture,robotsIndex:false},hypothetical,now).robots,{index:false,follow:false})
 assert.deepEqual(articleMetadata({...fixture,robotsFollow:false},hypothetical,now).robots,{index:true,follow:false})
 assert.equal(articleMetadata({...fixture,canonicalUrl:'https://other.example'},hypothetical,now).alternates,undefined)
 assert.equal(articleJsonLd(fixture,now).datePublished,fixture.publishedAt);assert.equal(articleJsonLd(fixture,now).dateModified,undefined)
 assert.equal(articleJsonLd({...fixture,publishedAt:'2999-01-01'},now),null)
 assert.equal(siteJsonLd()['@graph'][0]['@type'],'Organization')
 assert.equal(breadcrumbJsonLd([{name:'Home',path:'/'}]).itemListElement[0].item,SITE_ORIGIN+'/')
 const escaped=safeJsonLd({title:'</script><script>alert(1)</script>'})
 assert.ok(!escaped.includes('<'));assert.equal(JSON.parse(escaped).title,'</script><script>alert(1)</script>')
})
