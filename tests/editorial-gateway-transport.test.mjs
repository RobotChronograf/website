import test from 'node:test'
import assert from 'node:assert/strict'
import {createGatewayTransport,DELIVERY_ENDPOINT} from '../lib/cms/gateway-transport.mjs'
import {createEditorialDelivery} from '../lib/cms/editorial-v1.mjs'
import {editorialFixtures} from './editorial-fixtures.mjs'
const token='a'.repeat(64),scope={p_site_code:'robotchronograf',p_domain:'robotchronograf.org'}
test('Gateway transport reads all ten synthetic published fixtures without a DB credential',async()=>{
 const fixtures=editorialFixtures(),calls=[]
 const transport=createGatewayTransport({token,fetcher:async(url,options)=>{
  calls.push([url,options]);const u=new URL(url)
  assert.equal(u.origin,'https://italiarobotica.it')
  return Response.json({data:u.searchParams.get('op')==='list'?fixtures.map(f=>f.metadata):fixtures.find(f=>f.detail.slug===u.searchParams.get('slug'))?.detail??null})
 }})
 const d=createEditorialDelivery(transport);assert.equal((await d.list()).length,10)
 for(const f of fixtures)assert.equal((await d.get(f.detail.slug)).body.markdown,f.detail.body.markdown)
 assert.equal(await d.get('missing'),null)
 for(const [url,o] of calls){assert.ok(url.startsWith(DELIVERY_ENDPOINT+'?'));assert.equal(o.headers.authorization,'Bearer '+token);assert.equal(o.cache,'no-store');assert.equal(o.redirect,'error');assert.equal(o.method,'GET')}
})
test('Transport rejects unapproved scope, RPC, redirects and invalid envelopes',async()=>{
 let calls=0
 const t=createGatewayTransport({token,fetcher:async()=>{calls++;return Response.json({data:null})}})
 for(const [name,args] of [['other',scope],['fn_get_public_editorial_v1',{...scope,p_slug:'../private'}],['fn_get_public_editorial_v1',{...scope,p_domain:'evil.example',p_slug:'ok'}],['fn_get_public_editorial_v1',{...scope,p_slug:'ok',extra:true}]] )await assert.rejects(()=>t(name,args),/rejected/)
 assert.equal(calls,0);assert.throws(()=>createGatewayTransport({token:'bad'}),/unavailable/)
 for(const response of [new Response(null,{status:302,headers:{location:'https://evil.example'}}),Response.json({error:'secret'},{status:503}),Response.json({data:null,extra:'private'}),new Response('bad')]){
  const t=createGatewayTransport({token,fetcher:async()=>response})
  await assert.rejects(()=>t('fn_get_public_editorial_v1',{...scope,p_slug:'ok'}),/^Error: Editorial delivery unavailable$/)
 }
})
