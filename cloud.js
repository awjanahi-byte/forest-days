// Sign-in and shared storage, through Firebase. Each person's list is at users/<their id>/rows/<row id>.
import { initializeApp } from './vendor/firebase-app.js';
import { getAuth, connectAuthEmulator, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from './vendor/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, doc, setDoc, deleteDoc, onSnapshot } from './vendor/firebase-firestore.js';

let auth, db;
export function init(config) {
  const app = initializeApp(config);
  auth = getAuth(app);
  if (config.testAuth) connectAuthEmulator(auth, config.testAuth, { disableWarnings: true });
  // the cache keeps the list, and any change made without internet, until it can be sent
  db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
}
export const onUser = f => onAuthStateChanged(auth, u => f(u && { id: u.uid, email: u.email }));
export const signUp = (email, pass) => createUserWithEmailAndPassword(auth, email, pass);
export const signIn = (email, pass) => signInWithEmailAndPassword(auth, email, pass);
export const reset = email => sendPasswordResetEmail(auth, email);
export const leave = () => signOut(auth);

const rows = uid => collection(db, 'users', uid, 'rows');
export const watch = (uid, next, fail) => onSnapshot(rows(uid), { includeMetadataChanges: true },
  s => next(s.docs.map(d => [d.id, d.data()]), s.metadata.fromCache), fail);
// resolves when the server has it, which waits for internet
export const write = (uid, id, value) => value ? setDoc(doc(rows(uid), id), value) : deleteDoc(doc(rows(uid), id));
