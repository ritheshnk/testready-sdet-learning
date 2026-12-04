import Link from 'next/link';
import {notFound} from 'next/navigation';
import {blogPosts} from '@/lib/seed-content';
import {getAdminDb} from '@/lib/firebase-admin';

export const dynamic='force-dynamic';
export async function generateMetadata({params}){const{slug}=await params;const post=await findPost(slug);return {title:post?.title||'Testing article',description:post?.summary||'Software testing fieldnote.'};}
async function findPost(slug){
  const db=getAdminDb();
  if(db){const result=await db.collection('blogs').where('slug','==',slug).where('status','==','published').limit(1).get();if(!result.empty)return {id:result.docs[0].id,...result.docs[0].data()};}
  return blogPosts.find(item=>item.slug===slug)||null;
}
export default async function BlogPage({params}){const{slug}=await params;const post=await findPost(slug);if(!post)notFound();return <article className="content-shell scenario-detail"><div className="breadcrumbs"><Link href="/blogs">Testing blog</Link> › {post.category}</div><div className="lesson-kicker">{post.category} · {post.publishedAt||'Recently published'} · {post.readTime||'5 min read'}</div><h1>{post.title}</h1><p className="scenario-problem">{post.summary}</p>{(post.content||[]).map((section,index)=><section key={`${section.heading}-${index}`}><h2>{section.heading}</h2>{(section.paragraphs||[]).map((paragraph,pIndex)=><p key={pIndex}>{paragraph}</p>)}</section>)}<p className="config-note">Editorial note: Check current vendor documentation before relying on version-specific behavior.</p></article>}
