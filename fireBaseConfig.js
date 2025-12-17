import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
//
const firebaseConfig = {
  apiKey: "AIzaSyDlIsSWHiMqEzYtNxRA0e2SCVyGLt8c4cA",
  authDomain: "test1-b8dcb.firebaseapp.com",
  projectId: "test1-b8dcb",
  storageBucket: "test1-b8dcb.firebasestorage.app",
  messagingSenderId: "717724389660",
  appId: "1:717724389660:web:b89ac5fe1da5da32756ad9",
  measurementId: "G-YCSR5EJWQW",
};
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export const signUpFunction = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential.user;
  } catch (error) {
    console.log(error.code, error.message);
    throw error;
    // ..
  }
};
export const signpInFunction = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential.user;
  } catch (error) {
    console.log(error.code, error.message);
    throw error;
    // ..
  }
};
