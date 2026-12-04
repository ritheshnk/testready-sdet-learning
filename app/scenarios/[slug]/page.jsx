import {notFound} from 'next/navigation';
import {scenarios} from '@/lib/seed-content';
import ScenarioClient from '@/components/ScenarioClient';
export function generateStaticParams(){return scenarios.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}){const{slug}=await params;const item=scenarios.find(scenario=>scenario.slug===slug);return {title:item?.title||'Testing scenario',description:item?.problem||'Practice a software testing case scenario.'};}
export default async function ScenarioPage({params}){const{slug}=await params;const scenario=scenarios.find(item=>item.slug===slug);if(!scenario)notFound();return <ScenarioClient scenario={scenario}/>}
