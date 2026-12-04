'use client';
import Link from 'next/link';
import {useMemo,useState} from 'react';
import {useEffect} from 'react';

export default function DocsIndex({tracks}){
  const[query,setQuery]=useState('');
  const[completed,setCompleted]=useState(0);
  useEffect(()=>{const update=()=>{try{const data=JSON.parse(localStorage.getItem('testingDocsDone')||'{}');setCompleted(Object.values(data).filter(Boolean).length)}catch{setCompleted(0)}};update();window.addEventListener('storage',update);return()=>window.removeEventListener('storage',update)},[]);
  const normalized=query.trim().toLowerCase();
  const filtered=useMemo(()=>tracks.map(track=>({...track,lessons:track.lessons.filter(lesson=>!normalized||`${lesson.title} ${lesson.summary} ${lesson.language||''} ${track.title}`.toLowerCase().includes(normalized))})).filter(track=>track.lessons.length),[tracks,normalized]);
  const count=filtered.reduce((total,track)=>total+track.lessons.length,0);
  return <><div className="docs-progress-summary"><b>{completed}</b><span>of {tracks.reduce((sum,t)=>sum+t.lessons.length,0)} lessons completed on this device</span><a href="#docs-track-list">Browse lessons ↓</a></div><div className="docs-search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search free testing documentation" placeholder="Search testing, Python, SQL, APIs…" value={query} onChange={event=>setQuery(event.target.value)}/><kbd>Free</kbd></div><p className="docs-results" aria-live="polite">{normalized?`${count} lesson${count===1?'':'s'} found`:'Choose a path or search across all documentation.'}</p><div className="docs-track-list" id="docs-track-list">{filtered.map(track=><section className="docs-track" key={track.id}><div className="docs-track-heading"><div><span className="docs-track-label">LEARNING PATH</span><h2>{track.title}</h2><p>{track.description}</p></div><span className="docs-count">{track.lessons.length} lessons</span></div><div className="docs-lesson-grid">{track.lessons.map(lesson=><Link className="docs-lesson-card" href={`/docs/${track.id}/${lesson.id}`} key={lesson.id}><small>{lesson.language||'Concepts'} · {lesson.minutes||'8'} min</small><h3>{lesson.title}</h3><p>{lesson.summary}</p><span>Read lesson →</span></Link>)}</div></section>)}</div>{!filtered.length&&<div className="empty-state">No lessons match that search. Try a language, tool, or testing concept.</div>}</>;
}
