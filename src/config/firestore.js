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
  apiKey: "AIzaSyDeIWrFLvyKpp7xIftimo5XOdch-VZE_OY",
  authDomain: "todo-list-68c8a.firebaseapp.com",
  projectId: "todo-list-68c8a",
  storageBucket: "todo-list-68c8a.firebasestorage.app",
  messagingSenderId: "850279167394",
  appId: "1:850279167394:web:7612f3c293845bd3f66efb",
  measurementId: "G-G5RNJCXDM6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db =getFirestore(app);
const auth=getAuth(app);
export {auth,db};
