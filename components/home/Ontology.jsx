import { Activity, BrainCircuit, Users, Atom } from 'lucide-react'

export default function Ontology(){
  return (
<section id="ontology" className="py-24 px-6 bg-[#0c0c0f]">
        <div className="max-w-6xl mx-auto">
            <div className="mb-16">
                <h2 className="text-4xl serif mb-4">The Four Layers</h2>
                <div className="h-0.5 w-16 bg-indigo-500/50"></div>
                <p className="mt-4 text-slate-400 font-light">The historical RGC multi-layer architecture (2025 research vocabulary).</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-all group">
                    <div className="text-indigo-400 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                        <Activity className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl serif mb-2">Chronos</h3>
                    <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">Physical Time</p>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">
                        The real-time heartbeat. Defines motor loops, monotonic clocks, physics ticks, and the evolution cycle of the hardware.
                    </p>
                </div>

                <div className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-all group">
                    <div className="text-purple-400 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                        <BrainCircuit className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl serif mb-2">Kairos</h3>
                    <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">Cognitive Time</p>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">
                        Cognitive scheduling, predictive horizons and oneiric replay are proposed computational models, not changes to physical time.
                    </p>
                </div>

                <div className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-all group">
                    <div className="text-emerald-400 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                        <Users className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl serif mb-2">Aion</h3>
                    <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">Social Time</p>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">
                        Distributed interaction: proposed representation of turn-taking, coordination and causal ordering.
                    </p>
                </div>

                <div className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-all group">
                    <div className="text-cyan-400 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                        <Atom className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl serif mb-2">Metachronos</h3>
                    <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">Exotic Time</p>
                    <p className="text-sm text-slate-400 leading-relaxed font-light">
                        Exploratory vocabulary for simulation and hypothetical temporal regimes; no demonstrated quantum or relativistic capability.
                    </p>
                </div>
            </div>
        </div>
    </section>
  )
}
