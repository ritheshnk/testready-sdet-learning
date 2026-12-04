'use client';
import {useState} from 'react';
export default function DocsCode({language,code}){const[copied,setCopied]=useState(false);async function copy(){try{await navigator.clipboard.writeText(code);setCopied(true);setTimeout(()=>setCopied(false),1400);}catch{setCopied(false);}}return <div className="docs-code"><div className="docs-code-toolbar"><span>{language}</span><button onClick={copy}>{copied?'Copied':'Copy code'}</button></div><pre><code>{code}</code></pre></div>;}
