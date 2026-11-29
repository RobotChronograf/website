import {currentSeoPolicy} from './lib/seo/policy.mjs'
const noindex={key:'X-Robots-Tag',value:'noindex, nofollow'}
const config={poweredByHeader:false,images:{unoptimized:true},async headers(){
  const security=[{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'}]
  return [
    {source:'/:path*',headers:[...security,...(!currentSeoPolicy().indexing?[noindex]:[])]},
    {source:'/rgc/cert',headers:[noindex]},
  ]
}}
export default config
