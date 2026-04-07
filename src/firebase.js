// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getPerformance } from "firebase/performance";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDIeFW7M4r8-b7-wDZ7SizpkidyGB3NgmQ",
  authDomain: "neurovision-639e9.firebaseapp.com",
  projectId: "neurovision-639e9",
  storageBucket: "neurovision-639e9.firebasestorage.app",
  messagingSenderId: "1055470289254",
  appId: "1:1055470289254:web:75e4c767598b46c05c88a7",
  measurementId: "G-YQG8XGLBD0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Enable analytics
const analytics = getAnalytics(app);

// Enable performance monitoring
const perf = getPerformance(app);

// Export services
export { app, analytics, perf };