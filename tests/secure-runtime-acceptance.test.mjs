import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash,randomBytes} from 'node:crypto'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {readFileSync} from 'node:fs'
import {makeEditorialGateway,DELIVERY_RPC} from './fixtures/owner-delivery-gateway.mjs'
import {createGatewayTransport,DELIVERY_ENDPOINT} from '../lib/cms/gateway-transport.mjs'
import {createEditorialDelivery} from '../lib/cms/editorial-v1.mjs'
import {editorialFixtures} from './editorial-fixtures.mjs'
const digest=t=>createHash('sha256').update(t,'utf8').digest('hex')
test('Owner gateway test fixture is byte identical to the CMS pin',()=>{
 const bytes=readFileSync(new URL('./fixtures/owner-delivery-gateway.mjs',import.meta.url))
 const pin=JSON.parse(readFileSync(new URL('./fixtures/owner-delivery-gateway.pin.json',import.meta.url),'utf8'))
 assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),pin.git_blob_sha1)
 assert.equal(pin.repository,'italiarobotica/italiarobotica')
})
test('Real loopback HTTP: CMS gateway and Chronograf consumer exchange ten bodies; rotation, revocation and withdrawal',async()=>{
 const token=randomBytes(32).toString('hex'),rotated=randomBytes(32).toString('hex')
 const fixtures=editorialFixtures(),rows=new Map(fixtures.map(x=>[x.metadata.slug,x]))
 let grant=digest(token),active=true,expired=false,fail=false,redirect=false
 const handler=makeEditorialGateway({enabled:true,invoke:async(name,args)=>{
  assert.equal(name,DELIVERY_RPC);assert.equal(args.p_site_code,'robotchronograf');assert.equal(args.p_domain,'robotchronograf.org')
  assert.ok(!JSON.stringify(args).includes(token));assert.ok(!JSON.stringify(args).includes(rotated))
  if(fail)throw Error('synthetic upstream failure')
  if(!active||expired||args.p_token_sha256!==grant)return {authorized:false}
  return {authorized:true,data:args.p_operation==='list'?[...rows.values()].map(x=>x.metadata):rows.get(args.p_slug)?.detail??null}
 }})
 let redirected=0
 const server=createServer(async(req,res)=>{
  try{
   if(req.url==='/unexpected'){redirected++;res.writeHead(200).end('unexpected');return}
   if(redirect){res.writeHead(302,{location:'/unexpected'}).end();return}
   const response=await handler(new Request('http://127.0.0.1'+req.url,{method:req.method,headers:req.headers}))
   res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))
  }catch{res.writeHead(500).end('test handler failed')}
 })
 server.listen(0,'127.0.0.1');await once(server,'listening')
 const loopback='http://127.0.0.1:'+server.address().port
 // Test-only mapping of the fixed production endpoint to local HTTP; no external request.
 const fetcher=(url,options)=>{
  const u=new URL(url),expected=new URL(DELIVERY_ENDPOINT)
  assert.equal(u.origin,expected.origin);assert.equal(u.pathname,expected.pathname)
  return fetch(loopback+u.pathname+u.search,options)
 }
 const delivery=t=>createEditorialDelivery(createGatewayTransport({token:t,fetcher}))
 try{
  const d=delivery(token);assert.equal((await d.list()).length,10)
  for(const f of fixtures){const a=await d.get(f.metadata.slug);assert.equal(a.body.markdown,f.detail.body.markdown);assert.equal(a.seo.title,f.metadata.seo.title)}
  const slug=fixtures[0].metadata.slug
  const headers={authorization:'Bearer '+token}
  const bad=await fetch(loopback+'/api/editorial/robotchronograf/v1?op=list&site_code=other',{headers})
  assert.equal(bad.status,400);assert.equal(bad.headers.get('cache-control'),'private, no-store, max-age=0')
  await assert.rejects(()=>delivery(rotated).list(),/Editorial delivery unavailable/)
  rows.delete(slug);assert.equal(await d.get(slug),null);assert.equal((await d.list()).length,9)
  grant=digest(rotated);await assert.rejects(()=>d.list(),/Editorial delivery unavailable/)
  const next=delivery(rotated);assert.equal((await next.list()).length,9)
  expired=true;await assert.rejects(()=>next.list(),/Editorial delivery unavailable/)
  expired=false;active=false;await assert.rejects(()=>next.list(),/Editorial delivery unavailable/)
  active=true;fail=true;await assert.rejects(()=>next.list(),/Editorial delivery unavailable/)
  fail=false;redirect=true;await assert.rejects(()=>next.list(),/Editorial delivery unavailable/);assert.equal(redirected,0)
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve))}
})
test('Consumer bounds actual response bytes and rejects malformed UTF-8',async()=>{
 const token=randomBytes(32).toString('hex'),args={p_site_code:'robotchronograf',p_domain:'robotchronograf.org',p_slug:'fixture'}
 for(const response of [new Response(JSON.stringify({data:'x'.repeat(2*1024*1024)}),{headers:{'content-type':'application/json'}}),new Response(Uint8Array.from([0xff,0xff]),{headers:{'content-type':'application/json'}})]){
  const t=createGatewayTransport({token,fetcher:async()=>response})
  await assert.rejects(()=>t('fn_get_public_editorial_v1',args),/Editorial delivery unavailable/)
 }
})
