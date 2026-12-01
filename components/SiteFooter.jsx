import {trustPages} from '../lib/editorial/trust.mjs'
export default function SiteFooter(){return (
<footer id="contact" className="py-12 border-t border-white/5 text-center text-slate-600 font-light text-sm bg-[#050507] px-6">
        <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-slate-400">Robot Chronograf Project · research origins in 2025.</p>
            <nav aria-label="Research and editorial information" className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-slate-300">{trustPages.map(p=><a className="hover:text-indigo-300 underline underline-offset-4" href={p.path} key={p.path}>{p.label}</a>)}</nav>
            <div className="h-px w-12 bg-white/10 mx-auto"></div>
            
            <div className="text-xs leading-relaxed max-w-2xl mx-auto bg-white/5 p-6 rounded border border-white/5 text-slate-400 text-left font-mono">
                <p className="mb-2 uppercase tracking-widest text-[10px] text-indigo-400">License Information</p>
                <p className="mb-4">
                    The historical Python engine declares the 
                    <strong className="text-white">Polyform Noncommercial License 1.0.0</strong>.
                </p>
                <p className="mb-4">
                    Engine, specification and website rights are distinct; historical declarations require owner review.<br />
                    Consult the relevant source and copyright holder before use.
                </p>
                <p className="text-slate-500 border-t border-white/10 pt-4 mt-4">
                    Historical documents attribute the 2025 concept and architecture to <a className="underline text-indigo-300" href="/authors/pasquale-ranieri">Pasquale Ranieri</a>.<br />
                    Contact: <a href="mailto:info@robotchronograf.org" className="text-indigo-400 hover:underline">info@robotchronograf.org</a>
                </p>
            </div>
            
            <p className="text-[10px] text-slate-600">
                <strong><a href="https://openrgd.org" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors">OpenRGD</a></strong> is the complementary project; its canonical repository declares the MIT License.
            </p>
        </div>
    </footer>
)}
