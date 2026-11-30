export default function TemporalFragmentation(){
  return (
<section className="py-24 px-6 border-b border-white/5 bg-[#0a0a0c]">
        <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-light mb-8 serif">The Temporal Fragmentation</h2>
            <p className="text-slate-400 font-light leading-relaxed text-lg mb-8">
                Current robotic systems rely on disjointed time references: motor loops in milliseconds, planning in seconds, social interactions in rhythms. 
                <span className="text-indigo-200">The Robot Galactic Clock (RGC)</span> proposes a shared representation of these different temporal regimes for embodied AI.
            </p>
            <div className="flex justify-center gap-4">
                <a href="/authors/pasquale-ranieri" className="px-4 py-2 bg-white/5 rounded text-xs text-indigo-300 underline underline-offset-4">Historical concept &amp; architecture: Pasquale Ranieri</a>
            </div>
        </div>
    </section>
  )
}
