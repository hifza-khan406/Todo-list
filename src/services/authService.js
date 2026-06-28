import { auth } from "../config/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";
import { signOut } from "firebase/auth";
export const signupUser=async(email,password)=>{
    const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
    );
    return userCredential;
};


export const loginUser = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return userCredential;
};
export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.log(error);
  }
};