// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "studio-3742808283-45677",
  "appId": "1:582019409321:web:9bbb096f30e299c15050b8",
  "storageBucket": "studio-3742808283-45677.firebasestorage.app",
  "apiKey": "AIzaSyB6YMnZeHd9XzYJ4JFOBDWGgXpQOFxyzlo",
  "authDomain": "studio-3742808283-45677.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "582019409321"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
