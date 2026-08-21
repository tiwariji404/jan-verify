import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

// Using placeholder values, these should be replaced with actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDummyKeyForJanVerify123",
  authDomain: "jan-verify.firebaseapp.com",
  projectId: "jan-verify",
  storageBucket: "jan-verify.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcd1234dummy"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;
