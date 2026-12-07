import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBSfDV1WwaEy7adMVK0gTJxGTzEqrjgTXw",
  authDomain: "nowports-so.firebaseapp.com",
  projectId: "nowports-so",
  storageBucket: "nowports-so.firebasestorage.app",
  messagingSenderId: "724063591485",
  appId: "1:724063591485:web:52d947a433e07332ea9e54"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });