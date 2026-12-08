import Link from 'next/link';
import {notFound} from 'next/navigation';
import {allDocs,docsTracks,findDoc} from '@/lib/docs-content';
import DocsCode from '@/components/DocsCode';
import DocsPlayground from '@/components/DocsPlayground';
import DocsLessonGuide from '@/components/DocsLessonGuide';
import DocsDeepDive from '@/components/DocsDeepDive';

function DocsNavigation({className,current}){
 return <nav className={className} aria-label="Testing documentation lessons">{docsTracks.map(track=><section className="docs-sidebar-track" key={track.id}><h2>{track.title}</h2>{track.lessons.map(item=><Link className={item.id===current?'current':''} href={`/docs/${track.id}/${item.id}`} key={item.id}>{item.title}</Link>)}</section>)}</nav>;
}
export function generateStaticParams(){return allDocs.map(doc=>({topic:doc.trackId,lesson:doc.id}));}
export async function generateMetadata({params}){const{topic,lesson}=await params;const doc=findDoc(topic,lesson);return {title:doc?.title||'Testing documentation',description:doc?.summary||'Free practical software testing documentation.'};}
export default async function DocsLessonPage({params}){
 const{topic,lesson}=await params;const doc=findDoc(topic,lesson);if(!doc)notFound();
 const index=allDocs.findIndex(item=>item.id===doc.id&&item.trackId===topic);const previous=allDocs[index-1];const next=allDocs[index+1];
 return <div className="docs-layout">
  <aside className="docs-sidebar"><Link className="docs-back" href="/docs">← All documentation</Link><div className="docs-sidebar-title">FREE LEARNING PATHS</div><DocsNavigation className="docs-sidebar-nav" current={doc.id}/></aside>
  <details className="docs-mobile-nav"><summary>Browse all free lessons</summary><DocsNavigation className="docs-sidebar-nav" current={doc.id}/></details>
  <main className="docs-article">
   <div className="docs-breadcrumb"><Link href="/docs">Documentation</Link><span>›</span><span>{doc.trackTitle}</span></div>
   <div className="docs-article-kicker">{doc.language||'FOUNDATION'} · FREE LESSON {index+1} OF {allDocs.length}</div>
   <h1>{doc.title}</h1><p className="docs-lead">{doc.summary}</p>
   <div className="docs-article-callout"><b>What you will learn</b><p>{doc.summary} Use the explanation, worked example, and practice below to apply it in a testing context.</p></div>
   <DocsLessonGuide language={doc.language} title={doc.title}/>
   <DocsDeepDive doc={doc}/>
   <section className="docs-live-coding"><h2>Worked example and interactive practice</h2><p>First trace the example and expected behavior. Then edit the runnable sample where browser execution is supported; for other topics, record your solution and compare it with the review guidance.</p>{doc.language==='Text'||doc.language==='Examples'?<div className="docs-example">{doc.code}</div>:<DocsCode language={doc.language} code={doc.code}/>}<DocsPlayground doc={doc}/></section>
   <section className="docs-watch"><h2>Common mistake to avoid</h2><p>{doc.watch}</p></section>
   <section className="docs-check"><h2>Check your understanding</h2><p>Can you explain the concept in your own words, implement the exercise, predict the output, and name one important boundary or failure case?</p><details><summary>Review checklist</summary><p>A strong solution states the expected behavior, uses the syntax correctly, checks the result explicitly, covers at least one negative or boundary case, and explains what the test does not prove.</p></details></section>
   <nav className="docs-pager" aria-label="Lesson navigation">{previous?<Link href={previous.href}><small>← PREVIOUS</small><b>{previous.title}</b></Link>:<span/>}{next?<Link className="docs-pager-next" href={next.href}><small>NEXT LESSON →</small><b>{next.title}</b></Link>:<Link className="docs-pager-next" href="/docs"><small>FINISH PATH →</small><b>Explore all documentation</b></Link>}</nav>
   <p className="docs-feedback-note">All documentation is free. Check official vendor and language documentation when using version-specific features.</p>
  </main>
 </div>;
}
