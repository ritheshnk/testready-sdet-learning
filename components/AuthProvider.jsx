'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { getFirebaseClient } from '@/lib/firebase-client';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,setUser]=useState(null); const [loading,setLoading]=useState(true); const [available,setAvailable]=useState(false);
  useEffect(()=>{ const client=getFirebaseClient(); if(!client){queueMicrotask(()=>{setAvailable(false);setLoading(false);});return;} queueMicrotask(()=>setAvailable(true)); return onAuthStateChanged(client.auth,async next=>{ if(!next){setUser(null);setLoading(false);return;} try{const token=await next.getIdToken();const response=await fetch('/api/account/profile',{headers:{Authorization:`Bearer ${token}`}});const profile=response.ok?await response.json():{};setUser({...next,role:profile.role||'learner'});}catch{setUser({...next,role:'learner'});}finally{setLoading(false);} }); },[]);
  const value=useMemo(()=>({user,loading,available}),[user,loading,available]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){return useContext(AuthContext);}
