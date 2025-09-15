// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCFurLimqcGv_1781VJ8cos6RelWf0DZEo",
    authDomain: "mern-book-inventory-d8ebd.firebaseapp.com",
    projectId: "mern-book-inventory-d8ebd",
    storageBucket: "mern-book-inventory-d8ebd.firebasestorage.app",
    messagingSenderId: "758672690947",
    appId: "1:758672690947:web:a3f8cd370412b8583f6336"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;