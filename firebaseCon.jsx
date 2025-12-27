import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// --- Configuration 1 (Production/Main) ---
const firebaseConfig = {
  apiKey: "AIzaSyCi_7vON2iaQfV2PERv2m6m9YjZLNp--fM",
  authDomain: "kriya1-5fb0d.firebaseapp.com",
  projectId: "kriya1-5fb0d",
  storageBucket: "kriya1-5fb0d.appspot.com",
  messagingSenderId: "892248196632",
  appId: "1:892248196632:web:86e5a8f33dad9603eea56d",
  measurementId: "G-7LNS22RP2N"
};

// --- Configuration 2 (Rahul's / Testing) ---
const firebaseConfigtext = {
  apiKey: "AIzaSyBYrDsCksvALV5tP04tAL2qcE-RT2z4Du8",
  authDomain: "rahuldev-776f0.firebaseapp.com",
  projectId: "rahuldev-776f0",
  storageBucket: "rahuldev-776f0.firebasestorage.app",
  messagingSenderId: "825984374524",
  appId: "1:825984374524:web:094ebcdc339d0dfb15e979",
  measurementId: "G-YJRL15L83W"
};

// 1. Initialize the Default App (Check if already initialized to prevent hot-reload errors)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// 2. Initialize the Secondary App (GIVE IT A NAME: "rahulApp")
const apptext = getApps().find(a => a.name === "rahulApp") 
                ? getApp("rahulApp") 
                : initializeApp(firebaseConfigtext, "rahulApp");

// 3. Export Firestores
export const firestore = getFirestore(app);
export const firestoretext = getFirestore(apptext);