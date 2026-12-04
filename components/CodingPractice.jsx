'use client';
import {useEffect,useRef,useState} from 'react';
const basePath=process.env.NEXT_PUBLIC_BASE_PATH||'';

export default function CodingPractice({challenges}){
 const [open,setOpen]=useState({}),[draft,setDraft]=useState({});
 const [language,setLanguage]=useState({}),[runState,setRunState]=useState({});
 const worker=useRef(null);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem('sdetCodingDrafts')||'{}');queueMicrotask(()=>setDraft(saved))}catch{}return()=>worker.current?.terminate()},[]);
 function saveDraft(id,value){const next={...draft,[id]:value};setDraft(next);try{localStorage.setItem('sdetCodingDrafts',JSON.stringify(next))}catch{}}
 function runPython(item){worker.current?.terminate();setRunState(current=>({...current,[item.id]:'Running Python…'}));const current=new Worker(`${basePath}/pyodide-worker.js`,{type:'module'});worker.current=current;current.onmessage=({data})=>{if(data.type==='stdout'||data.type==='stderr')setRunState(state=>({...state,[item.id]:(state[item.id]||'\\n')+(data.type==='stderr'?'\\nError: ':'\\n')+data.line}));if(data.type==='done'){setRunState(state=>({...state,[item.id]:data.result||'Python completed.'}));current.terminate()}if(data.type==='error'){setRunState(state=>({...state,[item.id]:'Python error: '+data.message}));current.terminate()}};current.postMessage({type:'run',code:item.python+'\\n\\n'+item.pythonTest})}
 return <section className="coding-practice">
  <div className="coding-heading"><div className="eyebrow">SDET CODING WORKOUT</div><h2>Practise the code, then reveal a solution.</h2><p>Try each prompt first. Compare your approach with both Java and Python, then run the examples locally and add a test of your own.</p></div>
  <div className="coding-challenge-list">{challenges.map((item,index)=><article className="coding-challenge" key={item.id}>
   <div className="coding-challenge-meta"><span>CHALLENGE {String(index+1).padStart(2,'0')}</span><span>{item.level}</span><span>{item.concepts}</span></div>
   <h3>{item.title}</h3><p>{item.prompt}</p><div className="coding-examples"><b>Examples</b>{item.examples.map(example=><code key={example}>{example}</code>)}</div><label className="coding-answer-label">Your approach<textarea value={draft[item.id]||''} onChange={event=>saveDraft(item.id,event.target.value)} placeholder="Write pseudocode or your solution before revealing the model answer…" rows={4}/><small>Draft saves in this browser.</small></label>
   <button className="solution-toggle" aria-expanded={Boolean(open[item.id])} onClick={()=>setOpen(current=>({...current,[item.id]:!current[item.id]}))}>{open[item.id]?'Hide worked solution':'Show worked solution'} {open[item.id]?'↑':'↓'}</button>
   {open[item.id]&&<div className="coding-solution"><div className="coding-language-tabs">{['java','python'].map(lang=><button className={(language[item.id]||'java')===lang?'selected':''} key={lang} onClick={()=>setLanguage(current=>({...current,[item.id]:lang}))}>{lang==='java'?'Java':'Python'}</button>)}</div>{(language[item.id]||'java')==='java'&&<><p className="coding-context">Java snippet: place the method inside a class. Required imports:</p><pre><code>{item.javaImports||'No extra imports required.'}</code></pre></>}<pre><code>{item[language[item.id]||'java']}</code></pre>{(language[item.id]||'java')==='python'&&<><button className="primary-button coding-run" onClick={()=>runPython(item)}>▶ Run Python checks</button><p className="coding-run-output" aria-live="polite">{runState[item.id]||'Runs in a local browser worker.'}</p></>}<h4>Check these cases</h4><pre><code>{item.tests}</code></pre><h4>Why this works</h4><p>{item.explanation}</p></div>}
  </article>)}</div>
 </section>;
}
