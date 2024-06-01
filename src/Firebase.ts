import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "earthquakes-explorer-app.firebaseapp.com",
  databaseURL:
    "https://earthquakes-explorer-app-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "earthquakes-explorer-app",
  storageBucket: "earthquakes-explorer-app.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase
export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
