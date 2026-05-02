import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC-KptPWYDD9TQfNG2vbwDR6uBHpK8T8Ak",
  authDomain: "lumen-532ea.firebaseapp.com",
  projectId: "lumen-532ea",
  storageBucket: "lumen-532ea.firebasestorage.app",
  messagingSenderId: "436767468631",
  appId: "1:436767468631:web:f321c67b00d2e042504712",
  measurementId: "G-FFPJ0GP9GJ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;