'use client'
import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import {computeTemporalState,hex,snapshot,inspectionPath,EPOCH_ISO} from '../../lib/temporal/demo.mjs'

function QR({text,label}){
  const ref=useRef(null)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    if(!text||!ref.current)return
    let active=true
    QRCode.toCanvas(ref.current,text,{width:192,margin:2,errorCorrectionLevel:'M',color:{dark:'#020617',light:'#FFFFFF'}})
      .then(()=>{if(active)setFailed(false)}).catch(()=>{if(active)setFailed(true)})
    return ()=>{active=false}
  },[text])
  return <div className="flex flex-col items-center shrink-0 max-w-full">
    <canvas ref={ref} width="192" height="192" className="max-w-full h-auto" role="img" aria-label={label} />
    <p className="mt-2 text-[10px] text-slate-400 font-mono text-center max-w-[192px]">{label}</p>
    {failed&&<p role="status" className="text-xs text-amber-300">QR unavailable. Use the text/link below.</p>}
  </div>
}
export default function TemporalBarcode(){
  const [state,setState]=useState(null),[qr,setQr]=useState(null),[origin,setOrigin]=useState(''),[error,setError]=useState(false)
  const bar=useRef(null)
  useEffect(()=>{
    setOrigin(window.location.origin)
    function tick(){
      try {
        const s=computeTemporalState(Date.now());setState(s);setError(false)
        setQr(prev=>!prev||Math.abs(s.nowMs-prev.nowMs)>=1000?s:prev)
      } catch {setError(true);setState(null);setQr(null)}
    }
    tick();const timer=setInterval(tick,100);return()=>clearInterval(timer)
  },[])
  useEffect(()=>{
    const c=bar.current,ctx=c?.getContext('2d');if(!ctx)return
    ctx.clearRect(0,0,c.width,c.height)
    if(!state)return
    const w=c.width/64
    state.bytes.forEach((byte,i)=>{for(let b=7;b>=0;b--){ctx.fillStyle=byte&(1<<b)?'#38BDF8':'#020617';ctx.fillRect((i*8+7-b)*w,0,w,c.height)}})
  },[state])
  const json=qr?JSON.stringify(snapshot(qr)):''
  const url=qr&&origin?origin+inspectionPath(qr):''
  return <section id="rgc-time-section" className="border-b border-white/5 bg-[#050509]">
    <div className="max-w-6xl mx-auto px-3 md:px-6 py-6 md:py-8">
      <div className="glass-panel rounded-2xl w-full px-4 py-4 md:px-6 md:py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <div><h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400">RGC-16 Temporal Barcode</h2>
            <p className="text-xs text-slate-500 mt-1">Robot Galactic Clock Epoch: <span className="font-mono text-slate-300">{EPOCH_ISO}</span></p>
            <p className="text-xs text-amber-300 mt-2">Historical browser demo · unsigned · not a calibrated clock.</p>
          </div>
          <div className="text-[11px] text-slate-400 font-mono break-words">Layout: [CHR₃][CHR₂][CHR₁][CHR₀][KAI][AIO][RGC_HI][RGC_LO]</div>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full min-w-0"><canvas id="rgc-barcode" ref={bar} width="1024" height="48" role="img" aria-label="64 bit packed RGC demo barcode" className="w-full h-10 md:h-12 border border-slate-800/80 rounded-md bg-slate-900" />
            <pre id="rgc-hex-main" className="mt-2 font-mono text-xs text-slate-200">{state?'RGC-16 Timeword : 0x'+hex(state.rgc16,4):'Waiting for browser clock'}</pre>
            <pre id="rgc-hex-detail" className="font-mono text-[11px] text-slate-400 whitespace-pre-wrap break-all">{state?['CHR (seconds)   : 0x'+hex(state.baseSeconds,8),'KAI (mode)      : 0x'+hex(state.kairosMode),'AIO (phase)     : 0x'+hex(state.aionPhase),'PACKED BYTES    : '+state.bytes.map(b=>'0x'+hex(b)).join(' ')].join('\n'):''}</pre>
            {error&&<p role="status" className="text-xs text-amber-300">Browser time outside historical encoding range.</p>}
          </div>
          <div className="flex flex-wrap justify-center gap-4 lg:flex-nowrap">
            <div id="rgc-qr-json"><QR text={json} label="JSON · AGENT" /></div>
            <div id="rgc-qr-cert"><QR text={url} label="INSPECT · HUMAN (unsigned)" /></div>
          </div>
        </div>
        <p className="mt-3 text-xs text-slate-400">Live display: 10 Hz nominal. QR snapshot refreshes about once per second; no physical time accuracy is implied.</p>
        {qr&&<p className="text-xs text-slate-400 font-mono break-all">QR snapshot: {new Date(qr.nowMs).toISOString()}</p>}
        <div className="mt-4 grid md:grid-cols-2 gap-4 border-t border-white/5 pt-4">
          <div className="text-[11px] text-slate-400 min-w-0"><p className="uppercase tracking-widest mb-1">JSON layer (v1 · compact)</p><p>Original compact fields; no signature. Kairos and Aion values are illustrative.</p><pre className="mt-2 bg-black/40 rounded p-2 font-mono whitespace-pre-wrap break-all">{json||'Snapshot pending'}</pre></div>
          <div className="text-[11px] text-slate-400"><p className="uppercase tracking-widest mb-1">Inspection, not certification</p><p>The second QR opens a local inspection page for the untrusted encoded values. No signature is issued or verified.</p>{url&&<a id="inspect-snapshot" href={inspectionPath(qr)} className="inline-block mt-3 underline text-indigo-300">Inspect unsigned snapshot →</a>}</div>
        </div>
      </div>
    </div>
  </section>
}
