// Historical RGC-16 browser demonstration, not a clock authority.
export const EPOCH_ISO='2025-11-28T00:00:00Z'
export const EPOCH_MS=Date.parse(EPOCH_ISO)
export function computeTemporalState(nowMs){
  if(!Number.isSafeInteger(nowMs)||nowMs<EPOCH_MS||nowMs-EPOCH_MS>=2**32*1000) throw new RangeError('Timestamp outside legacy 32-bit epoch range')
  const diff=nowMs-EPOCH_MS, baseSeconds=Math.floor(diff/1000)
  const subtick=Math.floor((diff%1000)*(65535/1000))
  const hour=new Date(nowMs).getUTCHours()
  const kairosMode=hour>=2&&hour<6?0:hour>=18&&hour<22?2:1
  const aionPhase=Math.floor((Math.sin(baseSeconds/3600)*.5+.5)*255)
  const rgc16=(baseSeconds^(kairosMode<<8)^aionPhase^subtick)&0xFFFF
  const bytes=[(baseSeconds>>>24)&255,(baseSeconds>>>16)&255,(baseSeconds>>>8)&255,baseSeconds&255,kairosMode,aionPhase,(rgc16>>>8)&255,rgc16&255]
  return {nowMs,baseSeconds,subtick,kairosMode,aionPhase,rgc16,bytes}
}
export function hex(n,width=2){return n.toString(16).toUpperCase().padStart(width,'0')}
export function snapshot(s){return {v:1,t:'rgc_time_snapshot',e:EPOCH_ISO,n:new Date(s.nowMs).toISOString(),chr:s.baseSeconds,kai:s.kairosMode,aio:s.aionPhase,sub:s.subtick,r16:hex(s.rgc16,4)}}
export function inspectionPath(s){
  return '/rgc/cert?'+new URLSearchParams({v:'1',chr:s.baseSeconds.toString(16),kai:s.kairosMode.toString(16),aio:s.aionPhase.toString(16),r16:s.rgc16.toString(16),e:EPOCH_ISO}).toString()
}
export function parseInspection(q){
  if(!q||q.v!=='1'||q.e!==EPOCH_ISO)return null
  const spec={chr:[8,0xffffffff],kai:[2,2],aio:[2,255],r16:[4,65535]}, result={}
  for(const [key,[width,max]] of Object.entries(spec)){
    const value=q[key]
    if(typeof value!=='string'||value.length<1||value.length>width||!/^[a-f0-9]+$/i.test(value))return null
    const n=Number.parseInt(value,16)
    if(n>max)return null
    result[key]=n
  }
  return { ...result, epoch:EPOCH_ISO, claimedWholeSecond:new Date(EPOCH_MS+result.chr*1000).toISOString(), attestation:'UNVERIFIED', signature:null }
}
