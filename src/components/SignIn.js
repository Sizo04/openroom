import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import { auth } from "../firebase";

export const SignIn = () => {
  const signInWithGoogle = async () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    await auth.signInWithPopup(provider);
  };

  return <button onClick={signInWithGoogle}>Sign In with Google</button>;
};
