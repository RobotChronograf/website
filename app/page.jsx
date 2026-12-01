import Announcement from '../components/home/Announcement'
import TemporalBarcode from '../components/home/TemporalBarcode'
import SiteNav from '../components/SiteNav'
import Hero from '../components/home/Hero'
import TemporalFragmentation from '../components/home/TemporalFragmentation'
import Ontology from '../components/home/Ontology'
import Architecture from '../components/home/Architecture'
import Licensing from '../components/home/Licensing'
import Roadmap from '../components/home/Roadmap'
import SiteFooter from '../components/SiteFooter'
import {pageMetadata,SITE_DESCRIPTION} from '../lib/seo/policy.mjs'

export const metadata=pageMetadata({path:'/',title:'Temporal infrastructure for embodied intelligence',description:SITE_DESCRIPTION})

export default function Home(){return <>
  <Announcement/><TemporalBarcode/><SiteNav home/>
  <main id="main-content" tabIndex={-1}>
    <Hero/><TemporalFragmentation/><Ontology/><Architecture/><Licensing/><Roadmap/>
    <section className="py-20 px-6 border-t border-white/5"><div className="max-w-4xl mx-auto glass-panel rounded-xl p-8"><p className="text-xs uppercase tracking-widest text-indigo-300">Research journal</p><h2 className="text-3xl mt-3">Temporal research, with evidence.</h2><p className="text-slate-400 mt-4">The editorial area is prepared for OpenRGD's shared CMS. No articles or results are published by this migration preview.</p><div className="flex flex-wrap gap-5 mt-5"><a href="/topics" className="text-indigo-300 underline">Explore research topics →</a><a href="/articles" className="text-indigo-300 underline">Browse articles →</a><a href="/research-status" className="text-indigo-300 underline">Research status →</a><a href="/research-methodology" className="text-indigo-300 underline">Our research method →</a></div></div></section>
  </main><SiteFooter/>
</>}
