/* Firebase App & Authentication Module for Nurtura */
export let auth = null;
export let googleProvider = null;
export let signInWithEmailAndPassword = null;
export let createUserWithEmailAndPassword = null;
export let signOut = null;
export let onAuthStateChanged = (authObj, callback) => {};
export let signInWithPopup = null;

// Dynamically import Firebase without top-level await to ensure zero script blocking
import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js")
  .then(({ initializeApp }) => {
    return import("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js").then((authModule) => {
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
    });
  })
  .catch((err) => {
    console.warn("Firebase Auth CDN notice (offline mode active):", err);
  });
