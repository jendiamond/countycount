// The real log: Google sign-in, with activities saved in Firebase.
// These settings only say which Firebase project to use. They are not a password:
// firestore.rules decides who can read what.
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  collection, deleteDoc, doc, getFirestore, onSnapshot, query, setDoc, updateDoc, where,
} from 'firebase/firestore';

const app = initializeApp({
  apiKey: 'AIzaSyBf8tpOIcqkDvonpyU763iNL-ME7fXr4b0',
  authDomain: 'xmas-cards-pe3s7.firebaseapp.com',
  projectId: 'xmas-cards-pe3s7',
  storageBucket: 'xmas-cards-pe3s7.firebasestorage.app',
  messagingSenderId: '50595033205',
  appId: '1:50595033205:web:1c4b0643196472dceb083c',
});
const auth = getAuth(app);
const db = getFirestore(app);

// kind is one of the kinds in useEntries.js.
const entriesOf = (uid, kind) => collection(db, 'users', uid, kind);

export const watchUser = (onUser) => onAuthStateChanged(auth, onUser);

export function signIn() {
  const google = new GoogleAuthProvider();
  google.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, google);
}

export const leave = () => signOut(auth);

// Calls onChange with the entries now and after every change. Returns a stop function.
// With dates, only entries from the first to the last of them.
export function watchEntries(uid, kind, dates, onChange, onError) {
  const all = entriesOf(uid, kind);
  return onSnapshot(
    dates ? query(all, where('date', '>=', dates.first), where('date', '<=', dates.last)) : all,
    { includeMetadataChanges: true },
    (snapshot) => onChange(snapshot.docs.map((entry) => ({
      ...entry.data(),
      id: entry.id,
      saving: entry.metadata.hasPendingWrites,
    }))),
    onError,
  );
}

export function addEntry(uid, kind, entry, id) {
  const all = entriesOf(uid, kind);
  return setDoc(id ? doc(all, id) : doc(all), entry);
}

// changes is only what is different, such as { done: true }.
export const changeEntry = (uid, kind, id, changes) => updateDoc(doc(entriesOf(uid, kind), id), changes);

export const removeEntry = (uid, kind, id) => deleteDoc(doc(entriesOf(uid, kind), id));
