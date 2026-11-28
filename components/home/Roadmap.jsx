export default function Roadmap(){
  return (
<section id="roadmap" className="py-24 px-6 bg-slate-950">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl serif">Project Status</h2>
                <p className="text-slate-500 font-light mt-2">Historical roadmap · implementation status under review</p>
            </div>

            <div className="relative border-l border-white/10 ml-6 space-y-12">
                <div className="relative pl-12">
                    <div className="absolute -left-1.5 top-2 w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                    <div className="glass-panel p-6 rounded-lg border-l-4 border-indigo-500">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-medium text-white">
                                <a href="https://openrgd.org" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-300 transition-colors">OpenRGD Integration</a>
                            </h3>
                            <span className="px-2 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] uppercase tracking-wider rounded">Open Standard</span>
                        </div>
                        <p className="text-slate-400 font-light text-sm mb-4">
                            The structural foundation: historical work explored parsing the <a href="https://openrgd.org" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline decoration-indigo-500/30">Robot Graph Definition</a> format.
                        </p>
                        <ul className="text-xs text-slate-500 font-mono space-y-1">
                            <li>Core ontology mapping · historical work</li>
                            <li>Structural binding · historical work</li>
                        </ul>
                    </div>
                </div>

                <div className="relative pl-12">
                    <div className="absolute -left-1.5 top-2 w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                    <div className="glass-panel p-6 rounded-lg border-l-4 border-indigo-500">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-medium text-slate-200">RGC External API</h3>
                            <span className="px-2 py-1 bg-indigo-500/10 text-indigo-300 text-[10px] uppercase tracking-wider rounded">Research proposal</span>
                        </div>
                        <p className="text-slate-400 font-light text-sm">
                            A proposed interface for Robot Galactic Clock and Chronograf over REST and gRPC. No deployed service is claimed in this preview.
                        </p>
                    </div>
                </div>

                <div className="relative pl-12">
                    <div className="absolute -left-1.5 top-2 w-3 h-3 bg-slate-800 rounded-full"></div>
                    <div className="glass-panel p-6 rounded-lg border-l-4 border-slate-800 opacity-50">
                        <h3 className="text-lg font-medium text-slate-400">PAN-Galactic Extension</h3>
                        <p className="text-slate-500 font-light text-sm mt-1">
                            Long-term research for interplanetary fleet synchronization.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </section>
  )
}
