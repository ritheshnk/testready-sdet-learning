import Link from 'next/link';
import {notFound} from 'next/navigation';
import {qaQuestionSets} from '@/lib/seed-content';
import {companyInterviewSets} from '@/lib/company-interviews';
import InterviewQuestionList from '@/components/InterviewQuestionList';

const allSets=[...companyInterviewSets,...qaQuestionSets];
export function generateStaticParams(){return allSets.map(set=>({topic:set.id}));}
export async function generateMetadata({params}){const{topic}=await params;const set=allSets.find(item=>item.id===topic);return {title:set?.company?set.company+' Interview Prep for Testers':set?.title||'Interview Prep',description:set?.description||'Software testing interview questions.'};}
export default async function QuestionTopicPage({params}){
 const{topic}=await params;const set=allSets.find(item=>item.id===topic);if(!set)notFound();const company=Boolean(set.company);
 return <><section className="page-hero"><div className="eyebrow">{company?set.company.toUpperCase()+' · QA INTERVIEW PREP':set.questions.length+' PRACTICE QUESTIONS'}</div><h1>{company?set.company+' interview prep for testers':set.title+' interview questions'}</h1><p>{set.description}</p>{company&&<div className="company-rounds"><b>Typical preparation areas</b><span>{set.focus}</span><b>Round pattern you may encounter</b><span>{set.rounds}</span><b>Roles</b><span>{set.roles}</span></div>}</section><section className="content-shell">{company&&<div className="interview-note">Curated practice from common QA themes plus a company-relevant scenario. This is not an official or exhaustive transcript; hiring rounds vary by team and role.</div>}<InterviewQuestionList questions={set.questions} company={company}/><Link className="secondary-button" href="/interview-questions">← All Interview Prep companies</Link></section></>;
}
