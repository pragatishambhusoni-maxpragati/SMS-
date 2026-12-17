
// ==========================================
// 1. Import Firebase SDK
// ==========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  getCountFromServer
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Firebase Authentication
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
// ==========================================
// 2. Firebase Configuration
// ==========================================

const firebaseConfig = {
/*  apiKey: "AIzaSyB54A4_IqA0UI9K9iEvZRS_4rbluFn7BNcg",
  authDomain: "student-managementsystem-ed21d.firebaseapp.com",
  projectId: "student-managementsystem-ed21d",
  storageBucket: "student-managementsystem-ed21d.firebasestorage.app",
  messagingSenderId: "891602310869",
  appId: "1:891602310869:web:e8dc66bc7d4b670855345c",
  measurementId: "G-QC8K7XRZ76"
};
*/
apiKey: "AIzaSyB54A4_IqA0UIK9iEvZRS_4rbluFn7BNcg",
  authDomain: "student-managementsystem-ed21d.firebaseapp.com",
  projectId: "student-managementsystem-ed21d",
  storageBucket: "student-managementsystem-ed21d.firebasestorage.app",
  messagingSenderId: "891602310869",
  appId: "1:891602310869:web:e8dc66bc7d4b670855345c",
  measurementId: "G-QC8K7XRZ76"
};
// ==========================================
// 3. Initialize Firebase
// ==========================================

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
// ==========================================
// 4. Initialize Cloud Firestore
// ==========================================

const db = getFirestore(app);


// ==========================================
// 5. Export Firebase Functions
// ==========================================

export {
  app,
  db,
  auth,

  // Authentication
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,

  // Firestore
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  getCountFromServer
  
};

console.log("Firebase and Firestore initialized!");
