'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
const basePath=process.env.NEXT_PUBLIC_BASE_PATH||'';
let staticIndexPromise;
async function getStaticIndex(){
 staticIndexPromise ||= fetch(`${basePath}/search-index.json`).then(response=>response.ok?response.json():[]).catch(()=>[]);
 return staticIndexPromise;
}
function filterStaticIndex(entries,query){
 const terms=query.toLowerCase().split(/\s+/).filter(Boolean);
 return entries.map(item=>({item,score:terms.reduce((score,term)=>score+(item.title.toLowerCase().includes(term)?4:item.searchText.toLowerCase().includes(term)?1:0),0)})).filter(result=>result.score===terms.length*4||result.score>=terms.length).sort((a,b)=>b.score-a.score).slice(0,30).map(({item})=>item);
}
export default function SearchBox(){const[query,setQuery]=useState('');const[results,setResults]=useState([]);useEffect(()=>{const cleanQuery=query.trim();if(cleanQuery.length<2){setResults([]);return;}let cancelled=false;const timer=setTimeout(async()=>{try{if(process.env.NEXT_PUBLIC_GITHUB_PAGES==='true'){const entries=await getStaticIndex();if(!cancelled)setResults(filterStaticIndex(entries,cleanQuery));return;}const response=await fetch(`${basePath}/api/search?q=${encodeURIComponent(cleanQuery)}`);if(response.ok){const data=await response.json();if(!cancelled)setResults(data.results||[]);}}catch{if(process.env.NEXT_PUBLIC_GITHUB_PAGES==='true'){const entries=await getStaticIndex();if(!cancelled)setResults(filterStaticIndex(entries,cleanQuery));}else if(!cancelled)setResults([]);}},180);return()=>{cancelled=true;clearTimeout(timer);};},[query]);const visible=query.trim().length>1?results:[];return <div className="global-search"><label className="search-field"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search lessons, questions, scenarios, frameworks…" aria-label="Search all testing content"/></label>{query.length>1&&<div className="search-suggestions" role="listbox">{visible.slice(0,8).map((result,index)=><Link key={`${result.href}-${result.title}-${index}`} href={result.href} onClick={()=>setQuery('')}><small>{result.type}</small><b>{result.title}</b><span>{result.summary}</span></Link>)}{!visible.length&&<p>No matching content yet.</p>}</div>}</div>}
