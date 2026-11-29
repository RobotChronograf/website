import {notFound} from 'next/navigation'
import {articles} from '../../../lib/cms/server'
import SiteNav from '../../../components/SiteNav'
import SiteFooter from '../../../components/SiteFooter'
import JsonLd from '../../../components/JsonLd'
import {articleMetadata,articleJsonLd,breadcrumbJsonLd} from '../../../lib/seo/policy.mjs'
export const dynamic='force-dynamic'
export async function generateMetadata({params}){const {slug}=await params;const a=await articles.get(slug);return articleMetadata(a)}
export default async function Article({params}){const {slug}=await params;const a=await articles.get(slug);if(!a)notFound();return <><SiteNav/><JsonLd value={articleJsonLd(a)}/><JsonLd value={breadcrumbJsonLd([{name:'Home',path:'/'},{name:'Research articles',path:'/articles'},{name:a.title,path:'/articles/'+a.slug}])}/><main id="main-content" className="max-w-3xl mx-auto px-6 py-16"><a href="/articles" className="text-indigo-300 underline">Articles</a><h1 className="text-4xl mt-4">{a.title}</h1><p className="text-slate-400 mt-4">{a.summary}</p><time dateTime={a.publishedAt} className="text-xs text-slate-400">{a.publishedAt.slice(0,10)}</time><article className="mt-10 space-y-6 leading-relaxed">{a.blocks.map((b,i)=>b.type==='heading'?<h2 key={i} className="text-2xl">{b.text}</h2>:b.type==='source'?<p key={i}><a className="text-indigo-300 underline" href={b.href} rel="noopener noreferrer" target="_blank">{b.text}</a></p>:<p key={i}>{b.text}</p>)}</article></main><SiteFooter/></>}
