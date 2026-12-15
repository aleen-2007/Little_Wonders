import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBNj1uXeR9g_NsaL8BM3IlcPeZnps66CRQ",
  authDomain: "craftique-f7dc1.firebaseapp.com",
  projectId: "craftique-f7dc1",
  storageBucket: "craftique-f7dc1.firebasestorage.app",
  messagingSenderId: "348474494184",
 appId: "1:348474494184:web:4da5c11634282dd50a4d5d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); 
export const db = getFirestore(app);