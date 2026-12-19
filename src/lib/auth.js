import { auth, db } from '$lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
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
  operator: '/web/operator',
  driver: '/driver'
};

/** Where a signed-in user lands. Role lives in Firestore: users/{uid}.role */
export async function homeFor(user) {
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    const role = snap.exists() ? snap.data().role : null;
    return HOME_BY_ROLE[role] ?? '/home';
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
