import SiteNav from '../../components/SiteNav'
import SiteFooter from '../../components/SiteFooter'
import JsonLd from '../../components/JsonLd'
import {topics,topicPath,hasApprovedTopics} from '../../lib/editorial/topics.mjs'
import {pageMetadata,breadcrumbJsonLd} from '../../lib/seo/policy.mjs'

export const metadata=pageMetadata({path:'/topics',title:'Research topics: time, history and temporal intelligence',description:'Explore the editorial architecture of Robot Chronograf: time, temporal provenance and embodied intelligence.',index:hasApprovedTopics()})
export default function TopicIndex(){
  return <><SiteNav/><JsonLd value={breadcrumbJsonLd([{name:'Home',path:'/'},{name:'Research topics',path:'/topics'}])}/>
  <main id="main-content" className="max-w-5xl mx-auto px-6 py-16">
    <p className="text-xs uppercase tracking-widest text-indigo-300">Editorial architecture · preview</p>
    <h1 className="text-5xl mt-3">Research topics</h1>
    <p className="text-slate-400 mt-6 max-w-3xl">Three complementary research tracks for understanding time in robotics. These themes organize questions and future editorial work; they are not published experimental results.</p>
    <div className="grid md:grid-cols-3 gap-6 mt-10">{topics.map(topic=><article className="glass-panel rounded-xl p-6" key={topic.slug}><h2 className="text-2xl"><a href={topicPath(topic.slug)} className="hover:text-indigo-300">{topic.title}</a></h2><p className="text-slate-400 mt-4">{topic.description}</p><a href={topicPath(topic.slug)} className="inline-block text-indigo-300 underline mt-5">Explore {topic.title.toLowerCase()}</a></article>)}</div>
    <p className="mt-10 text-sm text-slate-400">The historical Chronograf ontology remains separate. Reviewed publications will appear in the <a className="underline text-indigo-300" href="/articles">research journal</a> after CMS acceptance.</p>
  </main><SiteFooter/></>
}
