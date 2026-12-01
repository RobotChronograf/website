'use client'
import { useEffect, useState } from 'react'
import { Github } from 'lucide-react'

export default function SiteNav({home=false}){
  const [compact,setCompact]=useState(false)
  useEffect(()=>{
    function sync(){setCompact(window.scrollY>50)}
    sync();window.addEventListener('scroll',sync,{passive:true})
    return ()=>window.removeEventListener('scroll',sync)
  },[])
  const links=[['Ontology','/#ontology'],['Architecture','/#architecture'],['Roadmap','/#roadmap'],['Topics','/topics'],['Articles','/articles'],['About','/about']]
  return <nav id="navbar" aria-label="Main navigation" className={'sticky top-0 w-full z-50 transition-all duration-300 px-3 md:px-6 '+(compact?'py-2':'py-6')}>
    <div className="max-w-6xl mx-auto flex justify-between items-center gap-3 glass-panel rounded-full px-4 md:px-6 py-3 shadow-lg shadow-black/20">
      <div className="flex items-center gap-4">
        <a href="/" className="text-lg font-light tracking-widest uppercase">RGC <span className="text-xs opacity-50 ml-1">2025</span></a>
        <div className="h-4 w-px bg-white/10 hidden md:block" />
        <a href="https://github.com/RobotChronograf/chronograf-spec" target="_blank" rel="noopener noreferrer" className="hidden lg:flex items-center gap-2 text-xs text-slate-400 hover:text-white"><Github className="w-4 h-4" aria-hidden="true" />Specs</a>
      </div>
      <div className="hidden lg:flex gap-5 text-sm font-light tracking-wide opacity-80">
        {links.map(([label,url])=><a key={url} href={home&&url.startsWith('/#')?url.slice(1):url} className="hover:text-indigo-400 transition-colors">{label}</a>)}
      </div>
      <details className="lg:hidden relative">
        <summary className="cursor-pointer text-sm py-2">Menu</summary>
        <div className="absolute right-0 top-full mt-4 rounded-xl bg-slate-950 border border-white/10 p-4 min-w-[10rem] flex flex-col gap-3">
          {links.map(([label,url])=><a key={url} href={url} className="py-2">{label}</a>)}
        </div>
      </details>
      <a href="#contact" className="text-xs border border-white/20 px-3 py-2 rounded-full hover:bg-white hover:text-black transition-all">Contact</a>
    </div>
  </nav>
}
