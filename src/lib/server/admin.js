import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { env } from '$env/dynamic/private';
import { env as pub } from '$env/dynamic/public';

export class ConfigError extends Error {}

function app() {
  if (getApps().length) return getApps()[0];
  const clientEmail = env.FIREBASE_CLIENT_EMAIL;
  const privateKey = env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!clientEmail || !privateKey) throw new ConfigError('Server is missing FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY.');
  return initializeApp({ credential: cert({ projectId: pub.PUBLIC_FIREBASE_PROJECT_ID, clientEmail, privateKey }) });
}

export const adminDb = () => getFirestore(app());
export const adminAuth = () => getAuth(app());
export { FieldValue };

/** Returns the signed-in user from an `Authorization: Bearer <idToken>` header, or null. */
export async function userFrom(request) {
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return null;
  try { return await adminAuth().verifyIdToken(token); } catch { return null; }
}
