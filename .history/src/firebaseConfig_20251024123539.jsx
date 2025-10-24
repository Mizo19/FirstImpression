// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAhIgnGcRvkKMWuQX_Wod2zPrk0vf-CDHE",
  authDomain: "mazine-3f13b.firebaseapp.com",
  projectId: "mazine-3f13b",
  storageBucket: "mazine-3f13b.firebasestorage.app",
  messagingSenderId: "751307899955",
  appId: "1:751307899955:web:ecc18653f1191d34d94f46",
  measurementId: "G-R98E2V1BL4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);