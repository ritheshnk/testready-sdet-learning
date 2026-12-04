import Link from 'next/link';
import './globals.css';
import {AuthProvider} from '@/components/AuthProvider';
import {ThemeProvider} from '@/components/ThemeProvider';
import Header from '@/components/Header';

export const metadata={title:{default:'TestReady — Learn software testing',template:'%s | TestReady'},description:'Free software testing documentation, programming and SQL tutorials, QA interview questions, scenarios, frameworks, roadmaps and browser-based practice.',metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000'),openGraph:{siteName:'TestReady',type:'website'},robots:{index:true,follow:true}};
export default function RootLayout({children}){return <html lang="en" suppressHydrationWarning><body><ThemeProvider><AuthProvider><Header/>{process.env.NEXT_PUBLIC_GITHUB_PAGES==='true'&&<aside className="hosting-notice">Public GitHub Pages preview: lessons, interview prep, and local coding labs are available. Account sync, editorial publishing, and server-backed feedback are disabled here.</aside>}<main>{children}</main><footer className="site-footer"><span>© 2026 TestReady · Free software testing education</span><span><Link href="/docs">Free documentation</Link> · <Link href="/about">About</Link> · <Link href="/contribute">Contribute</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></footer></AuthProvider></ThemeProvider></body></html>}
