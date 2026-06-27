import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCtTF_b-q66hnRZ-RxQhW3ArK7e-t4bKc0",
  authDomain: "reduxauth-78654.firebaseapp.com",
  databaseURL: "https://reduxauth-78654-default-rtdb.firebaseio.com",
  projectId: "reduxauth-78654",
  storageBucket: "reduxauth-78654.firebasestorage.app",
  messagingSenderId: "515567002669",
  appId: "1:515567002669:web:7f0d9090c76476867c84a4",
  measurementId: "G-T9GPT384T2"
};

// const firebaseConfig = {
//   apiKey: "AIzaSyAadRnxl07Ug_f8tOllNGEVCCp9j1orHuU",
//   authDomain: "auth-f5e79.firebaseapp.com",
//   projectId: "auth-f5e79",
//   storageBucket: "auth-f5e79.firebasestorage.app",
//   messagingSenderId: "142788404610",
//   appId: "1:142788404610:web:08d6fd48345bbbb6551b9b",
// };

const missingConfig = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

export const firebaseConfigError =
  missingConfig.length > 0
    ? `Faltan variables de entorno de Firebase: ${missingConfig.join(", ")}.`
    : null;

function getFirebaseApp(): FirebaseApp | null {
  if (firebaseConfigError) {
    return null;
  }

  if (getApps().length > 0) {
    return getApp();
  }

  return initializeApp(firebaseConfig);
}

export function getFirebaseClientAuth(): Auth | null {
  const app = getFirebaseApp();

  if (!app) {
    return null;
  }

  return getAuth(app);
}

export function getFirebaseClientFirestore(): Firestore | null {
  const app = getFirebaseApp();

  if (!app) {
    return null;
  }

  return getFirestore(app);
}
