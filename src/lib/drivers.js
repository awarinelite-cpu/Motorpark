import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, updateProfile, signOut } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, firebaseConfig } from '$lib/firebase';

/**
 * Admin creates a driver login. A temporary second Firebase app is used so the
 * admin stays signed in on the main app.
 */
export async function createDriver({ name, email, password, phone = '', plate = '', destination, fare = 0, seats = 18 }) {
  const temp = initializeApp(firebaseConfig, 'driver-create-' + Date.now());
  try {
    const tAuth = getAuth(temp);
    const { user } = await createUserWithEmailAndPassword(tAuth, email, password);
    await updateProfile(user, { displayName: name });
    await signOut(tAuth);
    const base = { name, destination, phone, plate, fare: Number(fare), seats: Number(seats), createdAt: serverTimestamp() };
    await setDoc(doc(db, 'users', user.uid), { ...base, role: 'driver', email });
    await setDoc(doc(db, 'drivers', user.uid), { ...base, active: true });
    return user.uid;
  } finally {
    await deleteApp(temp);
  }
}
