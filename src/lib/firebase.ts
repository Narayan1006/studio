import { initializeApp, getApps, getApp } from "firebase/app";

const firebaseConfig = {
  "projectId": "studio-1423067839-dc035",
  "appId": "1:604147339545:web:58412323f754dc6630b588",
  "storageBucket": "studio-1423067839-dc035.firebasestorage.app",
  "apiKey": "AIzaSyD6RRH3uBFIXQek5BTpkrkscSkLWAbpQMs",
  "authDomain": "studio-1423067839-dc035.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "604147339545"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
