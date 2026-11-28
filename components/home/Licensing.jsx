import { Globe, ExternalLink, CircleCheck, Lock, Github, Scale, Shield, Briefcase } from 'lucide-react'

export default function Licensing(){
  return (
<section className="py-24 px-6 bg-[#08080a] border-b border-white/5">
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl serif mb-4">Licensing &amp; project boundaries</h2>
                <p className="text-slate-400 font-light max-w-2xl mx-auto">
                    The projects have separate source and licensing histories. Review the relevant repository and applicable terms, 
                    rather than assuming that website access licenses an engine or specification.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-panel p-8 rounded-xl border-t-4 border-emerald-500 flex flex-col relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Globe className="w-24 h-24 text-emerald-500" aria-hidden="true" />
                    </div>
                    
                    <div className="mb-6">
                        <div className="text-emerald-400 text-xs font-bold tracking-widest uppercase mb-2">The Standard</div>
                        <h3 className="text-2xl font-serif text-white mb-2">OpenRGD</h3>
                        <p className="text-slate-500 text-sm">Robot Graph Definition</p>
                    </div>

                    <p className="text-slate-400 font-light mb-6 flex-grow">
                        A universal, open-source format to define robotic morphology and spatial constraints. Designed to be the HTML of robotics.
                    </p>

                    <div className="mb-8">
                        <a href="https://openrgd.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-4 py-2 rounded hover:bg-emerald-500/20 transition-all group-hover:border-emerald-500/50">
                            <span>Visit openrgd.org</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                    </div>

                    <div className="mt-auto space-y-4">
                        <div className="flex items-center gap-3 text-sm text-slate-300">
                            <CircleCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                            <span>MIT License (Open Source)</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-300">
                            <CircleCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                            <span>Free for Commercial Use</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-300">
                            <CircleCheck className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                            <span>Community Driven</span>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-8 rounded-xl border-t-4 border-indigo-500 flex flex-col relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Lock className="w-24 h-24 text-indigo-500" aria-hidden="true" />
                    </div>

                    <div className="mb-6">
                        <div className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2">The Product</div>
                        <h3 className="text-2xl font-serif text-white mb-2">Robot Chronograf</h3>
                        <p className="text-slate-500 text-sm">Temporal Operating System</p>
                    </div>

                    <p className="text-slate-400 font-light mb-8 flex-grow">
                        The historical Python reference engine declares PolyForm Noncommercial 1.0.0 in its metadata. The authoritative license text and current scope require reconciliation.
                    </p>
                    
                    <div className="mb-8">
                        <a href="https://github.com/RobotChronograf/chronograf-spec" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-4 py-2 rounded hover:bg-indigo-500/20 transition-all group-hover:border-indigo-500/50">
                            <Github className="w-3 h-3" aria-hidden="true" />
                            <span>View Specs on GitHub</span>
                        </a>
                    </div>

                    <div className="mt-auto space-y-4">
                        <div className="flex items-center gap-3 text-sm text-white font-medium bg-indigo-500/10 p-2 rounded border border-indigo-500/30">
                            <Scale className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                            <span>Polyform Noncommercial 1.0.0</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-300 pl-2">
                            <Shield className="w-4 h-4 text-indigo-500" aria-hidden="true" />
                            <span>Patent status not verified here</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-300 pl-2">
                            <Briefcase className="w-4 h-4 text-indigo-500" aria-hidden="true" />
                            <span>Commercial terms require owner review</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
