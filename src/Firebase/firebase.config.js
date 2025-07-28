// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4KtkSXSyHd7NMhQgG9WruFPdcWfC0onE",
  authDomain: "scholarshub-hub.firebaseapp.com",
  projectId: "scholarshub-hub",
  storageBucket: "scholarshub-hub.firebasestorage.app",
  messagingSenderId: "652008453299",
  appId: "1:652008453299:web:a057e3d2a4f733955d6cc6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;