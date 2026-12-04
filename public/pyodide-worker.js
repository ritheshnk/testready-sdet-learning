import {loadPyodide} from './pyodide/pyodide.mjs';

let runtime;
self.onmessage=async({data})=>{
  if(data?.type!=='run')return;
  try{
    runtime ||= await loadPyodide({indexURL:new URL('./pyodide/',self.location.href).href,stdout:(line)=>self.postMessage({type:'stdout',line}),stderr:(line)=>self.postMessage({type:'stderr',line})});
    const result=await runtime.runPythonAsync(data.code);
    self.postMessage({type:'done',result:result===undefined||result===null?'':String(result)});
  }catch(error){self.postMessage({type:'error',message:error?.message||String(error)});}
};
