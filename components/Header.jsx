'use client';
import Link from 'next/link';
import {useState} from 'react';
import {useAuth} from './AuthProvider';
import {useTheme} from './ThemeProvider';
export default function Header(){const[open,setOpen]=useState(false);const{user}=useAuth();const{theme,toggle}=useTheme();const nav=[['Learn','/learn'],['Free docs','/docs'],['Interview Prep','/interview-questions'],['Frameworks','/frameworks'],['Scenarios','/scenarios'],['Roadmaps','/roadmaps'],['Practice','/practice']];return <header className="site-header"><Link className="brand" href="/"><span className="brand-mark">T<span/></span><span>testready<span className="brand-dot">.</span></span></Link><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">☰</button><nav className={open?'main-nav open':'main-nav'}>{nav.map(([label,url])=><Link key={url} onClick={()=>setOpen(false)} href={url}>{label}</Link>)}</nav><div className="header-actions"><Link className="header-account" href={user?'/account':'/account'}>{user?'Dashboard':'Sign in'}</Link><button className="theme-toggle" onClick={toggle} aria-label="Toggle light and dark theme">{theme==='dark'?'☼':'☾'}</button></div></header>}
