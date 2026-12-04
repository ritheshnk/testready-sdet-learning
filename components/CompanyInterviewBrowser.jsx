'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
export default function CompanyInterviewBrowser({companies,topicSets}){
  const [query,setQuery]=useState('');
  const visible=useMemo(()=>companies.filter(company=>`${company.company} ${company.description} ${company.roles} ${company.focus}`.toLowerCase().includes(query.toLowerCase())),[companies,query]);
  return <>
    <label className="company-search"><span aria-hidden="true">⌕</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Find a company or testing skill…" aria-label="Search companies and testing skills"/></label>
    <p className="company-count">{visible.length} companies · QA and software testing roles</p>
    <div className="company-grid">{visible.map(company=><Link className="company-card" key={company.id} href={`/interview-questions/${company.id}`}>
      <div className="company-card-top"><span className="company-monogram">{company.company.slice(0,2).toUpperCase()}</span><span className="company-arrow" aria-hidden="true">↗</span></div>
      <span className="company-card-kicker">TESTING INTERVIEW PREP</span><h2>{company.company}</h2><p>{company.description}</p>
      <div className="company-card-meta"><span>{company.questions.length} detailed questions</span><span>{company.roles.split(' · ')[0]}</span></div>
      <div className="company-focus">{company.focus.split(', ').slice(0,3).map(skill=><span key={skill}>{skill}</span>)}</div>
    </Link>)}</div>
    {!visible.length&&<div className="empty-state">No company matches that search. Try a company name or skill such as Selenium or SQL.</div>}
    <section className="topic-prep"><div className="eyebrow">BUILD YOUR QA FOUNDATION</div><h2>Core testing question sets</h2><p>Revise concepts that appear across company interviews.</p><div className="topic-prep-grid">{topicSets.map(set=><Link className="topic-prep-card" key={set.id} href={`/interview-questions/${set.id}`}><b>{set.title}</b><span>{set.questions.length} practice questions ↗</span></Link>)}</div></section>
    <p className="interview-note">Preparation material based on common QA interview themes and role expectations. Interview rounds and questions change by team, location, level, and hiring cycle; this is not an official or exhaustive record of every question asked.</p>
  </>;
}
