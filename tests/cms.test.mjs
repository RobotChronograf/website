import test from 'node:test'
import assert from 'node:assert/strict'
import {eligiblePublication,createDelivery,SITE_CODE,SITE_ORIGIN} from '../lib/cms/delivery.mjs'
const base={siteCode:SITE_CODE,domain:'robotchronograf.org',siteActive:true,domainActive:true,status:'published',visibility:'public',versionId:'v1',publishedVersionId:'v1',slug:'fixture-only',title:'Fixture',summary:'Testing only',publishedAt:'2020-01-01T00:00:00Z',listed:true,robotsIndex:true,robotsFollow:true,canonicalUrl:SITE_ORIGIN+'/articles/fixture-only',blocks:[{type:'paragraph',text:'<script>text only</script>'},{type:'source',text:'Source',href:'https://example.org/reference'}]}
test('Only eligible versioned site publications accepted',()=>{
 assert.equal(eligiblePublication(base).slug,base.slug)
 for(const p of [{siteCode:'openrgd'},{domain:'italiarobotica.it'},{siteActive:false},{domainActive:false},{status:'draft'},{visibility:'private'},{publishedVersionId:'v2'},{publishedVersionId:null},{publishedAt:'invalid'},{publishedAt:'2999-01-01'},{scheduledFor:'2999-01-01'},{unpublishedAt:'2021-01-01'},{canonicalUrl:'https://other.example'},{blocks:[{type:'html',text:'<script>'}]},{blocks:[{type:'source',text:'X',href:'javascript:alert(1)'}]}])assert.equal(eligiblePublication({...base,...p}),null,JSON.stringify(p))
 assert.equal(eligiblePublication({...base,listed:false},{forList:true}),null)
 assert.equal(eligiblePublication({...base,listed:false}).robotsIndex,false)
})
test('Adapter fixes site and rejects mismatched returned slug',async()=>{
 const calls=[];const delivery=createDelivery({async list(site){calls.push(site);return [base,{...base,visibility:'private'}]},async get(site,slug){calls.push(site);return base}})
 assert.equal((await delivery.list()).length,1);assert.equal((await delivery.get('fixture-only')).title,'Fixture');assert.equal(await delivery.get('other'),null);assert.equal(await delivery.get('../bad'),null);assert.deepEqual(calls,[SITE_CODE,SITE_CODE,SITE_CODE])
})
