import {parseInspection,hex} from '../../../lib/temporal/demo.mjs'
import SiteNav from '../../../components/SiteNav'
import SiteFooter from '../../../components/SiteFooter'
export const metadata={title:'Unsigned RGC snapshot inspection',robots:{index:false,follow:false}}
export default async function Inspect({searchParams}){
  const data=parseInspection(await searchParams)
  return <><SiteNav/><main id="main-content" className="max-w-3xl mx-auto py-16 px-6"><p className="text-xs uppercase tracking-widest text-amber-300">UNVERIFIED · no certificate</p><h1 className="text-4xl mt-4">RGC snapshot inspection</h1><p className="text-slate-400 mt-4">Values come from the URL, not a verified time authority. No signature, physical observation or trusted timestamp is established.</p>
  {data?<dl className="glass-panel rounded-xl mt-8 p-6 space-y-4 font-mono text-sm">{[['Epoch',data.epoch],['Claimed whole second (UTC)',data.claimedWholeSecond],['CHR',hex(data.chr,8)],['KAI',hex(data.kai)],['AIO',hex(data.aio)],['RGC-16',hex(data.r16,4)],['Attestation',data.attestation]].map(([k,v])=><div key={k}><dt className="text-slate-400">{k}</dt><dd className="break-words">{v}</dd></div>)}</dl>:<p role="status" className="glass-panel rounded-xl mt-8 p-6">Missing or invalid legacy snapshot parameters.</p>}
  <p className="text-sm text-slate-400 mt-6">The historical QR omits the subtick; even the XOR word cannot be independently recomputed from this URL. This page performs only bounded syntax and range checks.</p><a href="/" className="text-indigo-300 underline inline-block mt-6">Back to demo</a></main><SiteFooter/></>
}
