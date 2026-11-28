// Proposed consumer-side DTO, not the current database RPC contract.
// Deliberately disconnected until CHWEB-0.3/0.4 delivery security review.
export const SITE_CODE='robotchronograf'
export const SITE_ORIGIN='https://robotchronograf.org'
export const validSlug=s=>typeof s==='string'&&s.length<=120&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)
function text(v,max){return typeof v==='string'&&v.trim().length>0&&v.length<=max}
function safeSource(url){try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
export function eligiblePublication(row,{now=Date.now(),forList=false}={}){
  if(!row||row.siteCode!==SITE_CODE||row.domain!==new URL(SITE_ORIGIN).hostname||row.siteActive!==true||row.domainActive!==true)return null
  if(row.status!=='published'||row.visibility!=='public'||!text(row.versionId,128)||row.versionId!==row.publishedVersionId)return null
  if(!validSlug(row.slug)||!text(row.title,300)||!text(row.summary,1000)||typeof row.publishedAt!=='string')return null
  const published=Date.parse(row.publishedAt);if(!Number.isFinite(published)||published>now)return null
  for(const key of ['scheduledFor','unpublishedAt'])if(row[key]!=null&&(!Number.isFinite(Date.parse(row[key]))||(key==='scheduledFor'?Date.parse(row[key])>now:Date.parse(row[key])<=now)))return null
  if(typeof row.listed!=='boolean'||typeof row.robotsIndex!=='boolean'||typeof row.robotsFollow!=='boolean'||(forList&&!row.listed))return null
  if(row.canonicalUrl!==SITE_ORIGIN+'/articles/'+row.slug)return null
  if(!Array.isArray(row.blocks)||!row.blocks.length||row.blocks.length>200)return null
  const blocks=[]
  for(const b of row.blocks){
    if(!b||!text(b.text,20000))return null
    if(b.type==='paragraph'||b.type==='heading')blocks.push({type:b.type,text:b.text})
    else if(b.type==='source'&&typeof b.href==='string'&&safeSource(b.href))blocks.push({type:'source',text:b.text,href:b.href})
    else return null
  }
  return {slug:row.slug,title:row.title,summary:row.summary,publishedAt:row.publishedAt,canonicalUrl:row.canonicalUrl,robotsIndex:row.listed&&row.robotsIndex,robotsFollow:row.robotsFollow,blocks}
}
export function createDelivery(provider){
  return {
    async list(){const rows=await provider.list(SITE_CODE);if(!Array.isArray(rows))throw new Error('Invalid delivery response');return rows.map(row=>eligiblePublication(row,{forList:true})).filter(Boolean)},
    async get(slug){if(!validSlug(slug))return null;const row=await provider.get(SITE_CODE,slug);return row?.slug===slug?eligiblePublication(row):null}
  }
}
