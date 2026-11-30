import { Cpu, Network, Globe, ChevronDown } from 'lucide-react'

export default function Hero(){
  return (
<section className="min-h-[85vh] flex flex-col justify-center items-center relative bg-gradient-radial -mt-20 overflow-hidden">
        <div className="absolute w-[600px] h-[600px] border border-white/5 rounded-full orbit pointer-events-none"></div>
        <div className="absolute w-[400px] h-[400px] border border-white/5 rounded-full orbit pointer-events-none" style={{animationDirection:'reverse',animationDuration:'30s'}}></div>

        <div className="text-center z-10 px-4 max-w-4xl mx-auto">
            <div className="inline-block mb-4 px-3 py-1 border border-indigo-500/30 rounded-full bg-indigo-500/10 text-indigo-300 text-xs tracking-widest uppercase fade-in-up">
                2025 architecture · research preview
            </div>
            <h1 className="text-5xl md:text-7xl font-medium mb-2 leading-tight fade-in-up delay-100">
                Robot <span className="serif italic text-gradient">Chronograf</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500 font-mono mb-3 fade-in-up delay-150">
                RGC — <span className="text-slate-200">temporal architecture research</span> for embodied agents.
            </p>
            <p className="text-lg md:text-xl text-slate-400 font-light tracking-wide mb-12 fade-in-up delay-200 max-w-2xl mx-auto">
                Research into time representation, synchronization, uncertainty and provenance for embodied intelligent agents.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center fade-in-up delay-300">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                    <span>Historical RGC-16 proposal</span>
                </div>
                <div className="w-px h-4 bg-slate-800 hidden md:block"></div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                    <Network className="w-4 h-4" aria-hidden="true" />
                    <span>OpenRGD integration research</span>
                </div>
                <div className="w-px h-4 bg-slate-800 hidden md:block"></div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                    <span>Temporal evidence &amp; provenance</span>
                </div>
            </div>
        </div>

        <div className="absolute bottom-10 animate-bounce opacity-50">
            <ChevronDown className="w-6 h-6" aria-hidden="true" />
        </div>
    </section>
  )
}
