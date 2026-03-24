const firebaseConfig = {
  apiKey: "AIzaSyARooi21K7Og2ghbwDky5TEeU-bl-SizJs",
  authDomain: "hotelapp-fd375.firebaseapp.com",
  projectId: "hotelapp-fd375",
  storageBucket: "hotelapp-fd375.appspot.com",
  messagingSenderId: "78692370511",
  appId: "1:78692370511:web:9d22c8a35cf66d64d4823a"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore database
const db = firebase.firestore();