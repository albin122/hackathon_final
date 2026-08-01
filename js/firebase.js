/* Firebase App & Authentication Module for Nurtura */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCT250ea-zN8P3FzIEey_278MoovYyd1Hk",
  authDomain: "nurtura-fe034.firebaseapp.com",
  projectId: "nurtura-fe034",
  storageBucket: "nurtura-fe034.firebasestorage.app",
  messagingSenderId: "937122013396",
  appId: "1:937122013396:web:468b7ee443f84243021b41",
  measurementId: "G-5G80M168YZ"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup
};
