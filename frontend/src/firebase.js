import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "kriyexide.firebaseapp.com",
  projectId: "kriyexide",
  storageBucket: "kriyexide.firebasestorage.app",
  messagingSenderId: "1048370683395",
  appId: "1:1048370683395:web:383effd63d97bc505f7836"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();