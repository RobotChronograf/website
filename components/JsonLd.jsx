import {safeJsonLd} from '../lib/seo/policy.mjs'
export default function JsonLd({value}){
  return value?<script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(value)}}/>:null
}
