
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDjFQ4hfR29UgXNs3A8iFpjGay9XW1EhEQ",
  authDomain: "pet-project-7ed75.firebaseapp.com",
  projectId: "pet-project-7ed75",
  storageBucket: "pet-project-7ed75.firebasestorage.app",
  messagingSenderId: "722945110446",
  appId: "1:722945110446:web:2aae9de6d2a906a243583f"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
