import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDTEbBuUREP1cblbbImLG0NZNNh4SaE6YA",
  authDomain: "queuebuddy-90022.firebaseapp.com",
  projectId: "queuebuddy-90022",
  storageBucket: "queuebuddy-90022.firebasestorage.app",
  messagingSenderId: "114311337047",
  appId: "1:114311337047:web:48df4405e9e909a1cfbf12",
  measurementId: "G-NKQBZVBJZS"
};
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)