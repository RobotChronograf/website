import SiteNav from './SiteNav'
import SiteFooter from './SiteFooter'
import JsonLd from './JsonLd'
import {getTrustPage} from '../lib/editorial/trust.mjs'
import {breadcrumbJsonLd,trustPageJsonLd} from '../lib/seo/policy.mjs'
const linkClass='text-indigo-300 hover:text-indigo-100 underline underline-offset-4 break-words'
function References({references=[]}){
  if(!references.length)return null
  return <ul aria-label="Source references" className="mt-4 space-y-2 text-sm">{references.map(({href,label})=><li key={href}><a className={linkClass} href={href}>{label}</a></li>)}</ul>
}
function EvidenceCards({statuses}){
  return <div className="grid gap-4 mt-6 sm:grid-cols-2">{statuses.map(item=><div key={item.label} className="glass-panel rounded-lg p-5 min-w-0">
    <p className="text-xs tracking-wider uppercase text-indigo-300 font-medium">{item.classification}</p>
    <h3 className="text-xl mt-3">{item.label}</h3>
    <p className="mt-3 text-slate-300 text-sm leading-7">{item.summary}</p>
    <p className="mt-3 text-sm text-slate-400 leading-6"><strong className="text-slate-200">Limit: </strong>{item.limit}</p>
    <References references={item.references}/>
  </div>)}</div>
}
export default function TrustPage({page}){
  const breadcrumb=[{name:'Home',path:'/'},{name:page.label,path:page.path}]
  return <><SiteNav/>
    <JsonLd value={breadcrumbJsonLd(breadcrumb)}/><JsonLd value={trustPageJsonLd(page)}/>
    <main id="main-content" tabIndex={-1} className="max-w-4xl mx-auto px-6 py-12 md:py-20">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-400 flex flex-wrap gap-2"><a className={linkClass} href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{page.label}</span></nav>
      <header className="mt-8 pb-8 border-b border-white/10">
        <p className="uppercase tracking-widest text-xs text-indigo-300">{page.approved?'Research information':'Research information · review candidate'}</p>
        <h1 className="text-4xl md:text-5xl mt-4 leading-tight break-words">{page.title}</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">{page.lead}</p>
      </header>
      <div className="space-y-12 mt-10">{page.sections.map((s,i)=><section aria-labelledby={'trust-section-'+i} key={s.heading}>
        <h2 id={'trust-section-'+i} className="text-2xl md:text-3xl leading-tight">{s.heading}</h2>
        {s.paragraphs.map((p,j)=><p key={j} className="mt-4 text-slate-300 leading-8">{p}</p>)}
        {s.items?.length?<ul className="list-disc pl-6 mt-4 space-y-3 text-slate-300 leading-7">{s.items.map(item=><li key={item}>{item}</li>)}</ul>:null}
        {s.statuses?.length?<EvidenceCards statuses={s.statuses}/>:null}
        <References references={s.references}/>
      </section>)}</div>
      <aside className="mt-12 glass-panel p-6 rounded-xl" aria-label="Project contact">
        <h2 className="text-xl">Contact and corrections</h2>
        <p className="mt-3 text-slate-300 leading-7">Project contact listed in the historical materials: <a className={linkClass} href="mailto:info@robotchronograf.org">info@robotchronograf.org</a>. See the <a className={linkClass} href="/editorial-policy">editorial policy</a> for correction guidance. Do not send sensitive evidence to public channels.</p>
      </aside>
      <nav aria-label="Related research information" className="mt-10 border-t border-white/10 pt-8">
        <h2 className="text-2xl">Related research information</h2>
        <ul className="grid sm:grid-cols-2 gap-3 mt-5">{page.related.map(path=>{const target=getTrustPage(path);return <li key={path}><a className="block glass-panel rounded-md px-4 py-3 text-indigo-300 hover:text-white" href={path}>{target.label} <span aria-hidden="true">→</span></a></li>})}</ul>
        <div className="mt-5 flex flex-wrap gap-5">{page.extraLinks?.map(({label,href})=><a key={href} href={href} className={linkClass}>{label}</a>)}</div>
      </nav>
    </main><SiteFooter/></>
}
