// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAWd47R_qSzcAOuZplFl80Dw3lI135DFdA",
  authDomain: "my-volunteer-management.firebaseapp.com",
  projectId: "my-volunteer-management",
  storageBucket: "my-volunteer-management.appspot.com",
  messagingSenderId: "1092305704484",
  appId: "1:1092305704484:web:1333a9dc88973be117eab1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default firebaseConfig;