import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyBoBeWwktirXxETXsAzqL7BTBk2ZY2w1wI",
  authDomain: "push1-16bfa.firebaseapp.com",
  projectId: "push1-16bfa",
  storageBucket: "push1-16bfa.firebasestorage.app",
  messagingSenderId: "304363586961",
  appId: "1:304363586961:web:e2d9df4cfca5abacaec630",
  measurementId: "G-HLY9LBC9W4"
};

const app = initializeApp(firebaseConfig);

console.log("Firebase initialized successfully!");

export default app;
