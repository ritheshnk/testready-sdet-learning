import {NextResponse} from 'next/server';
import crypto from 'node:crypto';
import {blogPosts} from '@/lib/seed-content';
import {getAdminDb,writeAudit} from '@/lib/firebase-admin';

export const dynamic='force-dynamic';
const recentSubmissions=new Map();

export async function GET(){
  const db=getAdminDb();
  if(!db)return NextResponse.json({items:blogPosts});
  const snapshot=await db.collection('blogs').where('status','==','published').limit(300).get();
  const custom=snapshot.docs.map(doc=>({id:doc.id,...doc.data()}));
  const customSlugs=new Set(custom.map(post=>post.slug));
  return NextResponse.json({items:[...custom,...blogPosts.filter(post=>!customSlugs.has(post.slug))]});
}

export async function POST(request){
  const ip=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';
  const nowMs=Date.now();
  if((recentSubmissions.get(ip)||0)>nowMs-15000)return NextResponse.json({error:'Please wait a few seconds before submitting another blog.'},{status:429});
  recentSubmissions.set(ip,nowMs);
  const data=await request.json().catch(()=>null);
  if(!data||typeof data.title!=='string'||typeof data.summary!=='string'||typeof data.category!=='string'||!Array.isArray(data.content))return NextResponse.json({error:'Title, summary, category and article sections are required.'},{status:400});
  const title=data.title.trim();
  const slug=String(data.slug||title.toLowerCase()).trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  if(!title||title.length>140||!slug||slug.length>160||data.summary.trim().length<20||data.summary.length>500||data.content.length<1||data.content.length>12)return NextResponse.json({error:'Check the title, URL, summary (20–500 characters), and 1–12 article sections.'},{status:400});
  const content=data.content.map(section=>({heading:String(section.heading||'').trim().slice(0,100),paragraphs:Array.isArray(section.paragraphs)?section.paragraphs.map(paragraph=>String(paragraph).trim()).filter(Boolean).slice(0,12):[]}));
  if(content.some(section=>!section.heading||!section.paragraphs.length||section.paragraphs.some(paragraph=>paragraph.length>4000)))return NextResponse.json({error:'Every section needs a heading and at least one paragraph (max 4,000 characters each).'}, {status:400});
  const db=getAdminDb();
  if(!db)return NextResponse.json({error:'Blog contributions are temporarily unavailable because the site publishing database is not configured yet.'},{status:503});
  const existing=await db.collection('blogs').where('slug','==',slug).limit(1).get();
  if(!existing.empty||blogPosts.some(post=>post.slug===slug))return NextResponse.json({error:'That blog URL is already in use.'},{status:409});
  const id=crypto.randomUUID();
  const now=new Date().toISOString();
  const words=[title,data.summary,...content.flatMap(section=>[section.heading,...section.paragraphs])].join(' ').split(/\s+/).length;
  const record={id,slug,title,summary:data.summary.trim(),category:data.category.trim().slice(0,60),content,readTime:`${Math.max(1,Math.ceil(words/220))} min read`,publishedAt:'In review',status:'inReview',authorUid:null,authorEmail:'Community contributor',createdAt:now,updatedAt:now,version:1};
  await db.collection('blogs').doc(id).set(record);
  await writeAudit(db,{uid:'public-contributor',action:'create:inReview',targetType:'blogs',targetId:id,after:record});
  return NextResponse.json({item:record,message:'Blog saved and submitted for review. It will appear in its category after approval and publication.'},{status:201});
}
