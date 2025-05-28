// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";  

const firebaseConfig = {
  apiKey: "AIzaSyCxj1HjyB8qUQcIwgulJGN0EEjTBJCoVeE",
  authDomain: "skripsianalis-da9fd.firebaseapp.com",
  projectId: "skripsianalis-da9fd",
  storageBucket: "skripsianalis-da9fd.appspot.com", 
  messagingSenderId: "74086362834",
  appId: "1:74086362834:web:40ceea65373abc3337470b",
  measurementId: "G-XDKDP4X7EF",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);  

export { auth, db, storage };
