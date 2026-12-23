// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";

import { Auth, getAuth } from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore/lite";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBBTA8olmc2QT4xR3SApt33nx0jM7x4ohM",
  authDomain: "property-search-d3738.firebaseapp.com",
  projectId: "property-search-d3738",
  storageBucket: "property-search-d3738.firebasestorage.app",
  messagingSenderId: "860893677014",
  appId: "1:860893677014:web:e13cf555d71d3a8f6b9077",
  measurementId: "G-G4Q5Z9RX1L"
};

let auth: Auth;
let firestore: Firestore;
//let storage: Storage;

// Initialize Firebase
const apps = getApps();
const app = apps.length ? apps[0] : initializeApp(firebaseConfig);

auth = getAuth(app);
firestore = getFirestore(app);
const storage = getStorage(app);

export { app, auth, firestore, storage };