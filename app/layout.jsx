import '@fontsource/inter/200.css'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/playfair-display/400-italic.css'
import './globals.css'

export const metadata={
  metadataBase:new URL('https://robotchronograf.org'),
  title:{default:'Robot Chronograf | Temporal OS',template:'%s | Robot Chronograf'},
  description:'Research into temporal representation, synchronization and provenance for embodied intelligent agents.',
  robots:{index:false,follow:false}
}
export default function RootLayout({children}){return <html lang="en" className="scroll-smooth"><body className="antialiased selection:bg-indigo-500 selection:text-white"><a className="skip-link" href="#main-content">Skip to content</a>{children}</body></html>}
