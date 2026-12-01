// Test-only conversion of the actual review packet to the exact public RPC shape.
// No CMS data, no approval, no route or provider. Fixed timestamps/UUIDs are synthetic.
import {buildReviewPacket} from '../tools/build-editorial-review-packet.mjs'
export function editorialFixtures(){
 return buildReviewPacket().items.map((item,i)=>{
  const d=item.draft_fields,stamp='2020-01-01T00:00:00.000Z'
  const metadata={schema_version:'1.0',site_code:'robotchronograf',domain:'robotchronograf.org',slug:d.slug,content_type:'post',version_id:'00000000-0000-4000-8000-'+String(i+1).padStart(12,'0'),version_no:1,title:d.title,summary:d.summary,excerpt:null,language:'en',published_at:stamp,updated_at:stamp,reading_time_minutes:null,listed:true,featured:false,robots_index:true,robots_follow:true,canonical_url:d.publication.canonical_url,seo:{title:d.seo.meta_title,description:d.seo.meta_description,og_title:d.seo.og_title,og_description:d.seo.og_description,twitter_card:d.seo.twitter_card},author:null}
  const detail={...metadata,body:{format:'markdown_v1',markdown:d.body_markdown},sources:d.sources.map(s=>({title:s.title,url:s.url,source_type:s.source_type,publisher:null,publication_date:null,verified_at:null})),internal_links:d.internal_links.map(({label,path,relation_type})=>({label,path,relation_type}))}
  return {id:item.id,item,metadata,detail}
 })
}
