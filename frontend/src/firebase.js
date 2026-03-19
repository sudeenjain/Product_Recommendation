import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCj822cVJ5nFky7AYACDsl7H16MyjcF70M",
  authDomain: "carrerready-ai.firebaseapp.com",
  projectId: "carrerready-ai",
  storageBucket: "carrerready-ai.firebasestorage.app",
  messagingSenderId: "342969536934",
  appId: "1:342969536934:web:6cf1b014ff9fa06d25bf67",
  measurementId: "G-65DNXYKWWC"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        return result.user;
    } catch (error) {
        console.error("Google Info Error", error);
        throw error;
    }
};

export const logout = async () => {
    return signOut(auth);
};
