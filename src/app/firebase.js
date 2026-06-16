import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2QvrQehYTcZIUaVBLr-wBwHHSDby0UXg",
  authDomain: "kedar-edits-final.firebaseapp.com",
  projectId: "kedar-edits-final",
  storageBucket: "kedar-edits-final.firebasestorage.app",
  messagingSenderId: "648436537566",
  appId: "1:648436537566:web:2668f5cab9db02c1498a4f",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();

export default app;