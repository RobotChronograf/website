import {articles} from '../lib/cms/server'
import {currentSeoPolicy,sitemapEntries} from '../lib/seo/policy.mjs'
export const dynamic='force-dynamic'
export default async function sitemap(){
  const policy=currentSeoPolicy()
  if(!policy.indexing)return []
  // Never query raw CMS tables. Provider failures are errors, not successful empty publications.
  return sitemapEntries(policy,await articles.list())
}
