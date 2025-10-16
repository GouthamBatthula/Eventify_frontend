    // Import the functions you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDQMPYs5Z8kGlQUiqYYzjoS2yCgWXcmQto",
  authDomain: "eventify-db4b0.firebaseapp.com",
  projectId: "eventify-db4b0",
  storageBucket: "eventify-db4b0.appspot.com",
  messagingSenderId: "1069050246820",
  appId: "1:1069050246820:web:aed629d1514c12f8f21831",
  measurementId: "G-7X9M25JKVJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
