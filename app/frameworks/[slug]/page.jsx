import {notFound} from 'next/navigation';
import {frameworks} from '@/lib/seed-content';
import FrameworkDetail from '@/components/FrameworkDetail';
export function generateStaticParams(){return frameworks.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}){const{slug}=await params;const item=frameworks.find(framework=>framework.slug===slug);return {title:item?.title||'Testing tool guide',description:item?.description||'Software testing framework guide.'};}
export default async function FrameworkPage({params}){const{slug}=await params;const item=frameworks.find(framework=>framework.slug===slug);if(!item)notFound();return <FrameworkDetail item={item}/>}
