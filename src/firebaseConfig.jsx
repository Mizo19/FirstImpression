// firebaseConfig.jsx
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your Firebase config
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
export const db = getDatabase(app); // <-- export the database so HostView can use it
