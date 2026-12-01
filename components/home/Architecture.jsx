import { CodeXml, GitBranch, ShieldCheck } from 'lucide-react'

export default function Architecture(){
  return (
<section id="architecture" className="py-24 px-6 border-y border-white/5 bg-[#0a0a0c]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2">
                <h2 className="text-3xl serif mb-8">Technical Architecture</h2>
                
                <div className="space-y-8">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                            <span className="font-mono text-sm">16b</span>
                        </div>
                        <div>
                            <h4 className="font-medium text-lg">RGC-16 Encoding</h4>
                            <p className="text-slate-400 text-sm font-light mt-1">
                                Historical 16-bit encoding proposal. The browser demo uses its own XOR-derived timeword; neither is a certified clock.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                            <CodeXml className="w-5 h-5 opacity-70" aria-hidden="true" />
                        </div>
                        <div>
                            <h4 className="font-medium text-lg">RGC Scan Protocol (v1)</h4>
                            <p className="text-slate-400 text-sm font-light mt-1">
                                QR scans return a structured JSON payload (<code>application/rgc+json</code>) with
                                compact snapshot fields for illustration. The current demo does not issue signatures or verified attestations.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                            <GitBranch className="w-5 h-5 opacity-70" aria-hidden="true" />
                        </div>
                        <div>
                            <h4 className="font-medium text-lg">Temporal Topology Graph (TTG)</h4>
                            <p className="text-slate-400 text-sm font-light mt-1">
                                A proposed graph for temporal dependencies and scheduling constraints; causal validity and safety require independent verification.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                            <ShieldCheck className="w-5 h-5 opacity-70" aria-hidden="true" />
                        </div>
                        <div>
                            <h4 className="font-medium text-lg">Integrity Manifest (TIM)</h4>
                            <p className="text-slate-400 text-sm font-light mt-1">
                                Proposed integrity manifest. This preview does not issue signatures or prove authenticity.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="md:w-1/2 glass-panel rounded-xl p-8 font-mono text-xs text-slate-400 flex flex-col justify-center">
                <div className="mb-4 text-slate-600">// Declared channels — .rcg v0.2 draft</div>
                <div className="space-y-2">
                    <div className="flex flex-wrap justify-between gap-2 border-b border-white/5 pb-1">
                        <span>0x1101 <span className="text-indigo-400">CHR_CORE</span></span>
                        <span className="text-slate-400">DECLARED</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-white/5 pb-1">
                        <span>0x2201 <span className="text-purple-400">KAI_PREDICT</span></span>
                        <span className="text-slate-400">DECLARED</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-white/5 pb-1">
                        <span>0xF000 <span className="text-cyan-400">ESC_PAN_REQUEST</span></span>
                        <span className="text-slate-400">DECLARED</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 pb-1 opacity-80">
                        <span>0xF103 <span className="text-red-900">ESC_GRACE</span></span>
                        <span>DECLARED</span>
                    </div>
                </div>
                <div className="mt-6 pt-4 border-t border-dashed border-white/10 text-center">
                    Source-based channel examples · no live runtime connection
                </div>
            </div>
        </div>
    </section>
  )
}
