// Candidate server transport, fixed origin/path and exact ABI only.
// Caller supplies owner-provisioned site-scoped token; no database key.
export const DELIVERY_ENDPOINT='https://italiarobotica.it/api/editorial/robotchronograf/v1'
const SCOPE={p_site_code:'robotchronograf',p_domain:'robotchronograf.org'}
const slugOk=s=>typeof s==='string'&&s.length<=120&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)
const exact=(x,k)=>x&&typeof x==='object'&&Object.keys(x).length===k.length&&k.every(a=>Object.hasOwn(x,a))
export function createGatewayTransport({token,fetcher=fetch}){
 if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))throw Error('Editorial delivery unavailable')
 return async(name,args)=>{
  if(args?.p_site_code!==SCOPE.p_site_code||args.p_domain!==SCOPE.p_domain)throw Error('Editorial scope rejected')
  const url=new URL(DELIVERY_ENDPOINT)
  if(name==='fn_list_public_editorial_v1'&&exact(args,['p_site_code','p_domain','p_content_type','p_limit','p_offset'])&&args.p_content_type==='post'&&args.p_limit===100&&Number.isInteger(args.p_offset)&&args.p_offset>=0&&args.p_offset<=900&&args.p_offset%100===0){
   url.searchParams.set('op','list');url.searchParams.set('offset',String(args.p_offset))
  }else if(name==='fn_get_public_editorial_v1'&&exact(args,['p_site_code','p_domain','p_slug'])&&slugOk(args.p_slug)){
   url.searchParams.set('op','get');url.searchParams.set('slug',args.p_slug)
  }else throw Error('Editorial request rejected')
  try{
   const response=await fetcher(url.href,{method:'GET',headers:{authorization:'Bearer '+token,accept:'application/json'},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000)})
   if(response.status!==200||!response.headers.get('content-type')?.includes('application/json'))throw Error('invalid response')
   const reader=response.body?.getReader()
   if(!reader)throw Error('missing body')
   const chunks=[];let total=0
   try{
    while(true){
     const {done,value}=await reader.read()
     if(done)break
     total+=value.byteLength
     if(total>2*1024*1024){await reader.cancel();throw Error('response too large')}
     chunks.push(value)
    }
   }finally{reader.releaseLock()}
   const result=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks,total)))
   if(!exact(result,['data']))throw Error('invalid envelope')
   return result.data
  }catch{throw Error('Editorial delivery unavailable')}
 }
}
