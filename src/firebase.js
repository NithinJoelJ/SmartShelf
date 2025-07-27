import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDyDqLetHL4Yc-uvZgpcngk_ApFt3KVtnw",
  authDomain: "smartshelf-ba918.firebaseapp.com",
  projectId: "smartshelf-ba918",
  storageBucket: "smartshelf-ba918.firebasestorage.app",
  messagingSenderId: "686887272657",
  appId: "1:686887272657:web:101179ff20fb1c9debc5f0",
  measurementId: "G-EPBD7QJZHX"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();