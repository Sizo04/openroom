import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";

firebase.initializeApp({
  apiKey: "AIzaSyBPlXterTYHA8h8gDpWJ16ksyQ-NjR_-Ic",
  authDomain: "openroom-ef692.firebaseapp.com",
  projectId: "openroom-ef692",
  storageBucket: "openroom-ef692.firebasestorage.app",
  messagingSenderId: "244474317250",
  appId: "1:244474317250:web:bf1e6209ec380581f3ee5b",
});

export const auth = firebase.auth();
export const db = firebase.firestore();
