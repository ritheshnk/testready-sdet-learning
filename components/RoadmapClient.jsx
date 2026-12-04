'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useAuth} from './AuthProvider';
import Feedback from './Feedback';

export default function RoadmapClient({roadmap}){
 const [done,setDone]=useState({}),[message,setMessage]=useState('');
 const {user}=useAuth();
 useEffect(()=>{
  try{queueMicrotask(()=>setDone(JSON.parse(localStorage.getItem('testready-roadmap-'+roadmap.id)||'{}')))}catch{}
  if(user)user.getIdToken().then(token=>fetch('/api/account/roadmap-progress?roadmapId='+encodeURIComponent(roadmap.id),{headers:{Authorization:'Bearer '+token}})).then(response=>response.ok?response.json():null).then(data=>{if(data?.completedNodes)setDone(data.completedNodes)}).catch(()=>{});
 },[user,roadmap.id]);
 const completed=Object.values(done).filter(Boolean).length;
 async function toggle(index){
  const next={...done,[index]:!done[index]};setDone(next);
  try{localStorage.setItem('testready-roadmap-'+roadmap.id,JSON.stringify(next))}catch{}
  if(!user)return;
  try{const token=await user.getIdToken();await fetch('/api/account/roadmap-progress',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({roadmapId:roadmap.id,completedNodes:next})})}catch{setMessage('Could not sync progress. Your current checks remain on this device.')}
 }
 return <><div className="roadmap-progress"><b>{completed} of {roadmap.nodes.length} nodes complete</b><span>{Math.round(completed/roadmap.nodes.length*100)}%</span><div><i style={{width:(completed/roadmap.nodes.length*100)+'%'}}/></div></div><div className="roadmap-visual" aria-label={roadmap.role+' roadmap visual node map'}>{roadmap.nodes.map((node,index)=><div className="roadmap-row" key={node[0]}><button className={'roadmap-node '+(done[index]?'complete':'')} onClick={()=>toggle(index)}><span className="roadmap-node-check">{done[index]?'✓':String(index+1).padStart(2,'0')}</span><span><b>{node[0]}</b><small>{node[1]} · ~{node[2]} hours</small></span><input aria-label={'Mark '+node[0]+' complete'} type="checkbox" checked={Boolean(done[index])} readOnly/></button>{node[3]&&<Link className="roadmap-node-resource" href={node[3]}>Open lesson or project →</Link>}{index<roadmap.nodes.length-1&&<i className="roadmap-connector"/>}</div>)}</div><p aria-live="polite">{message}</p><p className="roadmap-share"><button className="secondary-button" onClick={()=>window.print()}>Print roadmap</button> <button className="secondary-button" onClick={async()=>{await navigator.clipboard.writeText(location.href);setMessage('Roadmap link copied.')}}>Copy share link</button></p><details className="text-roadmap"><summary>Accessible text list</summary><ol>{roadmap.nodes.map((node,index)=><li key={node[0]}>{node[0]} — {node[1]}, approximately {node[2]} hours. {done[index]?'Complete.':'Not complete.'} {node[3]||''}</li>)}</ol></details><Feedback pageId={roadmap.id}/></>;
}
