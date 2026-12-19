import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase web config is public by design; access is controlled by Firebase security rules.
const firebaseConfig = {
  apiKey: 'AIzaSyAFYf74VlM5OzjNzZxOLPs2chBGHj4XG1U',
  authDomain: 'motorpark-ec065.firebaseapp.com',
  projectId: 'motorpark-ec065',
  storageBucket: 'motorpark-ec065.firebasestorage.app',
  messagingSenderId: '458253006766',
  appId: '1:458253006766:web:046d0876a89ae7d4f2fa3f'
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
