// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD97X1DHvqnrcklJJ9ZCmJChAb8tMe8WT4",
  authDomain: "learnpress-4dc6f.firebaseapp.com",
  projectId: "learnpress-4dc6f",
  storageBucket: "learnpress-4dc6f.firebasestorage.app",
  messagingSenderId: "799094945044",
  appId: "1:799094945044:web:c3cb033070a0ec46bffe01",
  measurementId: "G-9XW6Q1WZHF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export const auth = getAuth(app)
export const db = getFirestore(app)