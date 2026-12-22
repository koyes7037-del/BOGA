import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Add the BOGA Firebase Web App config from Firebase Console.
// These values identify the Firebase project; never put service-account keys here.
const firebaseConfig = {
  apiKey: 'PASTE_API_KEY_HERE',
  authDomain: 'PASTE_AUTH_DOMAIN_HERE',
  projectId: 'PASTE_PROJECT_ID_HERE',
  storageBucket: 'PASTE_STORAGE_BUCKET_HERE',
  messagingSenderId: 'PASTE_MESSAGING_SENDER_ID_HERE',
  appId: 'PASTE_APP_ID_HERE',
};

const isConfigured = Object.values(firebaseConfig).every(
  value => typeof value === 'string' && value.length > 0 && !value.startsWith('PASTE_')
);

export const firebaseApp = isConfigured
  ? (getApps().length ? getApp() : initializeApp(firebaseConfig))
  : null;

export const db = firebaseApp ? getFirestore(firebaseApp) : null;
export const firebaseReady = Boolean(firebaseApp);
