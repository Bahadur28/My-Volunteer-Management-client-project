import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import firebaseConfig from "./firebase.config.js"; // ✅ default import

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth; // ✅ export auth

