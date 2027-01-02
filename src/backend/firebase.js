// The real log: Google sign-in, with activities saved in Firebase.
// These settings only say which Firebase project to use. They are not a password:
// firestore.rules decides who can read what.
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  collection, deleteDoc, doc, getFirestore, onSnapshot, query, setDoc, where,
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

const activitiesOf = (uid) => collection(db, 'users', uid, 'activities');

export const watchUser = (onUser) => onAuthStateChanged(auth, onUser);

export function signIn() {
  const google = new GoogleAuthProvider();
  google.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, google);
}

export const leave = () => signOut(auth);

// Calls onChange with the day's activities now and after every change. Returns a stop function.
export function watchDay(uid, date, onChange, onError) {
  return onSnapshot(
    query(activitiesOf(uid), where('date', '==', date)),
    { includeMetadataChanges: true },
    (snapshot) => onChange(snapshot.docs.map((entry) => ({
      ...entry.data(),
      id: entry.id,
      saving: entry.metadata.hasPendingWrites,
    }))),
    onError,
  );
}

export const addActivity = (uid, activity) => setDoc(doc(activitiesOf(uid)), activity);

export const removeActivity = (uid, id) => deleteDoc(doc(activitiesOf(uid), id));
