// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAHAfxClzMgdHnCuRXrvszqt_zqk73zbZY",
  authDomain: "test-app-16560.firebaseapp.com",
  projectId: "test-app-16560",
  storageBucket: "test-app-16560.firebasestorage.app",
  messagingSenderId: "419230168799",
  appId: "1:419230168799:web:4dc9c9d5936ab5cad61b6a"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth()
export const  db = getFirestore()
export const storage = getStorage()