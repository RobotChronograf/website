// CMS-owned fixed-scope HTTP bridge. No caller-selected site/domain/RPC.
// Only a digest of a high-entropy bearer reaches the service-only database RPC.
import {createHash} from 'node:crypto'
export const DELIVERY_SCOPE=Object.freeze({p_site_code:'robotchronograf',p_domain:'robotchronograf.org'})
export const DELIVERY_ENABLED=false // Explicit release gate; database grant is a separate gate.
export const DELIVERY_RPC='fn_read_scoped_editorial_gateway_v1'
const slugOk=s=>typeof s==='string'&&s.length<=120&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)
const hash=s=>createHash('sha256').update(s,'utf8').digest('hex')
const exact=(obj,keys)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).length===keys.length&&keys.every(k=>Object.hasOwn(obj,k))
function reply(body,status=200){return Response.json(body,{status,headers:{'Cache-Control':'private, no-store, max-age=0','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'}})}
export function makeEditorialGateway({enabled=false,invoke}){
 return async request=>{
  if(!enabled)return reply({error:'not_found'},404)
  const auth=request.headers.get('authorization')??''
  if(!/^Bearer [a-f0-9]{64}$/.test(auth))return reply({error:'unauthorized'},401)
  if(request.method!=='GET')return reply({error:'method_not_allowed'},405)
  const q=new URL(request.url).searchParams,keys=[...q.keys()]
  if(new Set(keys).size!==keys.length)return reply({error:'invalid_request'},400)
  const op=q.get('op')
  let slug=null,offset=0
  if(op==='list'){
   if(keys.some(k=>!['op','offset'].includes(k)))return reply({error:'invalid_request'},400)
   const raw=q.get('offset')??'0'
   if(!/^(?:0|[1-9]\d{0,2})$/.test(raw)||Number(raw)%100!==0)return reply({error:'invalid_request'},400)
   offset=Number(raw)
  }else if(op==='get'){
   if(keys.some(k=>!['op','slug'].includes(k))||!slugOk(q.get('slug')))return reply({error:'invalid_request'},400)
   slug=q.get('slug')
  }else return reply({error:'invalid_request'},400)
  try{
   const result=await invoke(DELIVERY_RPC,{...DELIVERY_SCOPE,p_token_sha256:hash(auth.slice(7)),p_operation:op,p_slug:slug,p_offset:offset})
   if(exact(result,['authorized'])&&result.authorized===false)return reply({error:'unauthorized'},401)
   if(!exact(result,['authorized','data'])||result.authorized!==true)throw Error('invalid authorization envelope')
   const data=result.data
   if(op==='list'?!Array.isArray(data)||data.length>100:data!==null&&(typeof data!=='object'||Array.isArray(data)))throw Error('invalid response')
   const rows=op==='list'?data:data===null?[]:[data]
   if(rows.some(r=>!r||r.site_code!==DELIVERY_SCOPE.p_site_code||r.domain!==DELIVERY_SCOPE.p_domain||r.schema_version!=='1.0'||r.content_type!=='post'||(op==='get'&&r.slug!==slug)||(op==='list'&&(Object.hasOwn(r,'body')||Object.hasOwn(r,'sources')||Object.hasOwn(r,'internal_links')))))throw Error('scope mismatch')
   const body={data}
   if(Buffer.byteLength(JSON.stringify(body),'utf8')>2*1024*1024)throw Error('response too large')
   return reply(body)
  }catch{return reply({error:'unavailable'},503)}
 }
}
