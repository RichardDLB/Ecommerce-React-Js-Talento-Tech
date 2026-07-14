// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDuoo-gRUQkBJTHGQ4QawQDUJenhYwxqwk",
    authDomain: "bdtalentotechreactjs.firebaseapp.com",
    projectId: "bdtalentotechreactjs",
    storageBucket: "bdtalentotechreactjs.firebasestorage.app",
    messagingSenderId: "226349281527",
    appId: "1:226349281527:web:013319d5b14f436d3ee3f2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)