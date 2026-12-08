'use client';
import { createContext,useContext,useEffect,useMemo,useState } from 'react';
const ThemeContext=createContext(null);
export function ThemeProvider({children}){const[theme,setTheme]=useState('light');useEffect(()=>{const saved=localStorage.getItem('testready_theme');const preferred=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';const initial=saved||preferred;document.documentElement.dataset.theme=initial;setTheme(initial)},[]);const toggle=()=>setTheme(value=>{const next=value==='dark'?'light':'dark';localStorage.setItem('testready_theme',next);document.documentElement.dataset.theme=next;return next;});const value=useMemo(()=>({theme,toggle}),[theme]);return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>}
export function useTheme(){return useContext(ThemeContext);}
