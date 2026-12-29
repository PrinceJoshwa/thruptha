import './globals.css'
import './experience.css'
import './standards.css'
import Script from 'next/script'
const ga=process.env.NEXT_PUBLIC_GA_ID
export const metadata = {
 title:'Thruptha | Executive Presence & Emotional Intelligence',
 description:'Personal and professional development, executive presence and workplace learning.',
 ...(process.env.GOOGLE_SITE_VERIFICATION ? {verification:{google:process.env.GOOGLE_SITE_VERIFICATION}} : {})
}
export default function RootLayout({children}){
 return <html lang="en"><body>{children}{ga&&<><Script src={'https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ga)} strategy="afterInteractive"/><Script id="google-analytics" strategy="afterInteractive">{'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",'+JSON.stringify(ga)+');'}</Script></>}</body></html>
}


