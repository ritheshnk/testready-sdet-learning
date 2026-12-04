'use client';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
export function firebaseConfigured() { return Boolean(config.apiKey && config.authDomain && config.projectId && config.appId); }
let app;
export function getFirebaseClient() {
  if (!firebaseConfigured()) return null;
  app = app || getApps().find(item => item.name === 'testready-client') || initializeApp(config, 'testready-client');
  return { app, auth: getAuth(app), googleProvider: new GoogleAuthProvider() };
}
