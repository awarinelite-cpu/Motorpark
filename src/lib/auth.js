import { auth, db } from '$lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from 'firebase/auth';

const HOME_BY_ROLE = {
  admin: '/web/admin',
  driver: '/driver'
};

/** Where a signed-in user lands. Role lives in Firestore: users/{uid}.role */
export async function homeFor(user) {
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      // first login: record the account as a passenger (rules only allow role 'passenger' here)
      await setDoc(ref, { role: 'passenger', name: user.displayName ?? '', email: user.email ?? '', createdAt: serverTimestamp() });
      return '/home';
    }
    return HOME_BY_ROLE[snap.data().role] ?? '/home';
  } catch {
    return '/home';
  }
}

export async function loginWithEmail(email, password, remember = true) {
  await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return homeFor(user);
}

export async function loginWithGoogle() {
  const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
  return homeFor(user);
}

export function friendlyError(e) {
  const c = e?.code ?? '';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found'))
    return 'Incorrect email or password.';
  if (c.includes('too-many-requests')) return 'Too many attempts. Try again later.';
  if (c.includes('operation-not-allowed')) return 'This sign-in method is not enabled yet.';
  if (c.includes('popup-closed')) return 'Sign-in was cancelled.';
  return 'Could not sign in. Please try again.';
}

import { createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail } from 'firebase/auth';

export async function signUpWithEmail({ name, phone, email, password }) {
  await setPersistence(auth, browserLocalPersistence);
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(user, { displayName: name });
  try {
    await setDoc(doc(db, 'users', user.uid), { role: 'passenger', name, phone, email, createdAt: serverTimestamp() });
  } catch (e) {
    // Auth account exists; profile doc is created on next login by homeFor()
    console.error('Profile save failed', e);
  }
  return '/home';
}

export const resetPassword = (email) => sendPasswordResetEmail(auth, email);

export function signupError(e) {
  const c = e?.code ?? '';
  if (c.includes('email-already-in-use')) return 'That email already has an account. Try logging in.';
  if (c.includes('weak-password')) return 'Password must be at least 6 characters.';
  if (c.includes('invalid-email')) return 'Enter a valid email address.';
  if (c.includes('operation-not-allowed')) return 'Email sign-up is not enabled yet.';
  if (c.includes('network-request-failed')) return 'Network problem. Check your internet and try again.';
  if (c.includes('invalid-api-key') || c.includes('api-key-not-valid')) return 'App configuration error (invalid Firebase API key). Check the Vercel environment variables.';
  if (c.includes('configuration-not-found')) return 'Firebase Authentication is not set up yet. Enable it in the Firebase console.';
  if (c.includes('unauthorized-domain')) return 'This website domain is not authorised in Firebase (Authentication > Settings > Authorized domains).';
  if (c.includes('too-many-requests')) return 'Too many attempts. Please wait a few minutes and try again.';
  console.error('Signup error', e);
  return `Could not create your account (${c || e?.message || 'unknown error'}). Please try again.`;
}
