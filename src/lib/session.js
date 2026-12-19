import { readable } from 'svelte/store';
import { auth } from '$lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

/** undefined = still loading, null = signed out, object = signed in */
export const user = readable(undefined, (set) => onAuthStateChanged(auth, (u) => set(u)));
