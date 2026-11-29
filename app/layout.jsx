import '@fontsource/inter/200.css'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/playfair-display/400-italic.css'
import './globals.css'
import JsonLd from '../components/JsonLd'
import {CANONICAL_ORIGIN,SITE_DESCRIPTION,currentSeoPolicy,robotsMeta,siteJsonLd} from '../lib/seo/policy.mjs'

export const metadata={
  metadataBase:new URL(CANONICAL_ORIGIN),
  title:{default:'Robot Chronograf | Temporal OS',template:'%s | Robot Chronograf'},
  description:SITE_DESCRIPTION,
  robots:robotsMeta(currentSeoPolicy())
}
export default function RootLayout({children}){return <html lang="en" className="scroll-smooth"><body className="antialiased selection:bg-indigo-500 selection:text-white"><a className="skip-link" href="#main-content">Skip to content</a><JsonLd value={siteJsonLd()}/>{children}</body></html>}
