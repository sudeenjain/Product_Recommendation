import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBiq8-NFcDIXRdJS7iWS5jTYlOblO5V0SA",
  authDomain: "product-recommendation-2edd3.firebaseapp.com",
  projectId: "product-recommendation-2edd3",
  storageBucket: "product-recommendation-2edd3.firebasestorage.app",
  messagingSenderId: "992644599645",
  appId: "1:992644599645:web:8c941fd9519895a0c222b4",
  measurementId: "G-G9C7X1X5W0"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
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
