import 'dotenv/config';
import {getAdminAuth,getAdminDb,writeAudit} from '../lib/firebase-admin.js';

const email=process.argv[2]?.trim().toLowerCase();
if(!email){console.error('Usage: npm run seed:admin -- admin@example.com');process.exit(1);}
const auth=getAdminAuth();const db=getAdminDb();
if(!auth||!db){console.error('Firebase Admin is not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.');process.exit(1);}
const user=await auth.getUserByEmail(email);const ref=db.collection('users').doc(user.uid);const before=await ref.get();const previous=before.exists?before.data():{};await ref.set({uid:user.uid,email:user.email,displayName:user.displayName||'',role:'admin',createdAt:previous.createdAt||new Date().toISOString(),updatedAt:new Date().toISOString()},{merge:true});await writeAudit(db,{uid:user.uid,action:'bootstrap-admin-role',targetType:'user',targetId:user.uid,before:previous,after:{uid:user.uid,email:user.email,role:'admin'}});console.log(`Admin role assigned to ${email}. Keep this command and service credentials private.`);
