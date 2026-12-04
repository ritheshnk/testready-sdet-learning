import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

let adminApp;
function envCredentials() {
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_CLIENT_EMAIL || !privateKey) return null;
  return { projectId: process.env.FIREBASE_PROJECT_ID, clientEmail: process.env.FIREBASE_CLIENT_EMAIL, privateKey };
}
export function getAdminApp() {
  if (adminApp) return adminApp;
  const existing = getApps().find(app => app.name === 'testready-admin');
  if (existing) adminApp = existing;
  else {
    const credentials = envCredentials();
    if (!credentials) return null;
    adminApp = initializeApp({ credential: cert(credentials), projectId: credentials.projectId }, 'testready-admin');
  }
  return adminApp;
}
export function getAdminDb() { const app = getAdminApp(); return app ? getFirestore(app) : null; }
export function getAdminAuth() { const app = getAdminApp(); return app ? getAuth(app) : null; }
export async function requireUser(request) {
  const auth = getAdminAuth();
  if (!auth) return { error: 'Firebase Admin is not configured on the server.', status: 503 };
  const header = request.headers.get('authorization') || '';
  const token = header.replace(/^Bearer\s+/i, '');
  if (!token) return { error: 'Sign-in required.', status: 401 };
  try { const decoded = await auth.verifyIdToken(token, true); return { user: decoded }; }
  catch { return { error: 'Your session is invalid. Sign in again.', status: 401 }; }
}
export async function requireRole(request, roles) {
  const result = await requireUser(request);
  if (result.error) return result;
  const db = getAdminDb();
  const profile = await db.collection('users').doc(result.user.uid).get();
  const role = profile.exists ? profile.get('role') || 'learner' : 'learner';
  if (!roles.includes(role)) return { error: 'You do not have permission for this action.', status: 403 };
  return { user: result.user, role };
}
export async function writeAudit(db, { uid, action, targetType, targetId, before, after }) {
  await db.collection('auditLogs').add({ uid, action, targetType, targetId, before: before ?? null, after: after ?? null, createdAt: new Date().toISOString() });
}
