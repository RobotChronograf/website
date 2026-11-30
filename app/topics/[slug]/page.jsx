import {notFound} from 'next/navigation'
import SiteNav from '../../../components/SiteNav'
import SiteFooter from '../../../components/SiteFooter'
import JsonLd from '../../../components/JsonLd'
import {topics,getTopic,topicPath} from '../../../lib/editorial/topics.mjs'
import {pageMetadata,breadcrumbJsonLd} from '../../../lib/seo/policy.mjs'

export const dynamicParams=false
export function generateStaticParams(){return topics.map(({slug})=>({slug}))}
export async function generateMetadata({params}){
  const topic=getTopic((await params).slug)
  return topic?pageMetadata({path:topicPath(topic.slug),title:topic.heading,description:topic.description,index:topic.approved===true}):{title:'Topic unavailable',robots:{index:false,follow:false}}
}
export default async function TopicPage({params}){
  const topic=getTopic((await params).slug)
  if(!topic)notFound()
  return <><SiteNav/><JsonLd value={breadcrumbJsonLd([{name:'Home',path:'/'},{name:'Research topics',path:'/topics'},{name:topic.title,path:topicPath(topic.slug)}])}/>
    <main id="main-content" className="max-w-4xl mx-auto px-6 py-16">
      <a href="/topics" className="text-indigo-300 underline">Research topics</a>
      <p className="text-xs uppercase tracking-widest text-indigo-300 mt-8">Research agenda · editorial preview</p>
      <h1 className="text-4xl mt-3">{topic.heading}</h1><p className="text-slate-400 leading-relaxed mt-6">{topic.intro}</p>
      <section className="glass-panel rounded-xl p-8 mt-10"><h2 className="text-2xl">Research questions</h2><ul className="list-disc pl-6 space-y-4 mt-5 text-slate-300">{topic.questions.map(q=><li key={q}>{q}</li>)}</ul></section>
      <section className="mt-10"><h2 className="text-2xl">Related research and source context</h2><ul className="space-y-3 mt-4">{topic.references.map(ref=><li key={ref.href}><a href={ref.href} className="text-indigo-300 underline">{ref.label}</a></li>)}</ul><p className="text-sm text-slate-400 mt-4">These references identify related research and proposals, not independently verified results.</p></section>
      <section className="mt-10"><h2 className="text-2xl">Explore other tracks</h2><ul className="space-y-3 mt-4">{topics.filter(t=>t.slug!==topic.slug).map(t=><li key={t.slug}><a className="text-indigo-300 underline" href={topicPath(t.slug)}>{t.title}</a></li>)}</ul></section>
    </main><SiteFooter/></>
}
