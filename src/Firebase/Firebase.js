// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAjtztnqdOg8ANEkZ4TlJvX6LV-V4AioCw",
  authDomain: "fir-fighter-536f9.firebaseapp.com",
  projectId: "fir-fighter-536f9",
  storageBucket: "fir-fighter-536f9.firebasestorage.app",
  messagingSenderId: "848168371897",
  appId: "1:848168371897:web:98da0f67e8d9392dab7d68",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
