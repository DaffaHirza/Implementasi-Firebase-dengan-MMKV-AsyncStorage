// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCn3lep_L1goK5yJ7DZ-jlYD2c4RvEtKb8",
  authDomain: "my-app-4fe5a.firebaseapp.com",
  projectId: "my-app-4fe5a",
  storageBucket: "my-app-4fe5a.firebasestorage.app",
  messagingSenderId: "930516679662",
  appId: "1:930516679662:web:b90bc7e3377cc506e66cff",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
