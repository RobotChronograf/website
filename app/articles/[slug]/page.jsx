import {notFound} from 'next/navigation'
import {articles} from '../../../lib/cms/server'
import SiteNav from '../../../components/SiteNav'
import SiteFooter from '../../../components/SiteFooter'
import JsonLd from '../../../components/JsonLd'
import ArticleBody from '../../../components/ArticleBody.mjs'
import {articleMetadata,articleJsonLd,breadcrumbJsonLd} from '../../../lib/seo/policy.mjs'
export const dynamic='force-dynamic'
export async function generateMetadata({params}){const {slug}=await params;return articleMetadata(await articles.get(slug))}
export default async function Article({params}){
 const {slug}=await params,a=await articles.get(slug)
 if(!a)notFound()
 const listed=await articles.list()
 return <><SiteNav/><JsonLd value={articleJsonLd(a)}/><JsonLd value={breadcrumbJsonLd([{name:'Home',path:'/'},{name:'Research articles',path:'/articles'},{name:a.title,path:'/articles/'+a.slug}])}/><main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-6 py-16 min-w-0"><a href="/articles" className="text-indigo-300 underline">Articles</a><h1 className="text-4xl mt-4 break-words">{a.title}</h1><p className="text-slate-400 mt-4">{a.summary}</p><div className="mt-4 text-sm text-slate-400">{a.author?<p>Author: {a.author}</p>:null}<time dateTime={a.publishedAt}>{a.publishedAt.slice(0,10)}</time></div><article className="mt-10 min-w-0"><ArticleBody article={a} listed={listed}/></article></main><SiteFooter/></>
}
