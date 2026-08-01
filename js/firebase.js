/* Firebase App & Authentication Module for Nurtura */
let auth = null;
let googleProvider = null;
let signInWithEmailAndPassword = null;
let createUserWithEmailAndPassword = null;
let signOut = null;
let onAuthStateChanged = () => {};
let signInWithPopup = null;

try {
  const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js");
  const authModule = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js");

  const firebaseConfig = {
    apiKey: "AIzaSyCT250ea-zN8P3FzIEey_278MoovYyd1Hk",
    authDomain: "nurtura-fe034.firebaseapp.com",
    projectId: "nurtura-fe034",
    storageBucket: "nurtura-fe034.firebasestorage.app",
    messagingSenderId: "937122013396",
    appId: "1:937122013396:web:468b7ee443f84243021b41"
  };

  const app = initializeApp(firebaseConfig);
  auth = authModule.getAuth(app);
  googleProvider = new authModule.GoogleAuthProvider();
  signInWithEmailAndPassword = authModule.signInWithEmailAndPassword;
  createUserWithEmailAndPassword = authModule.createUserWithEmailAndPassword;
  signOut = authModule.signOut;
  onAuthStateChanged = authModule.onAuthStateChanged;
  signInWithPopup = authModule.signInWithPopup;
} catch (err) {
  console.warn("Firebase Auth CDN load notice:", err);
}

export {
  auth,
  googleProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup
};
