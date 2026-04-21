import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Placeholder configuration - update with real ones later
const firebaseConfig = {
  apiKey: "AIzaSy_YOUR_API_KEY_HERE_12345",
  authDomain: "expense-tracker-xxxxx.firebaseapp.com",
  projectId: "expense-tracker-xxxxx",
  storageBucket: "expense-tracker-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

let app;
let auth;
let db;

try {
  // Only initialize real Firebase if the placeholder key was replaced
  if (firebaseConfig.apiKey !== "AIzaSy_YOUR_API_KEY_HERE_12345") {
    app = initializeApp(firebaseConfig);
    // Using AsyncStorage for persistence in React Native
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });
    db = getFirestore(app);
  } else {
    console.log("Using Mock Firebase Mode (Placeholder keys detected)");
  }
} catch (error) {
  console.log("Firebase App already initialized or invalid config");
}

export { auth, db };
// Export app as default in case we need it
export default app;
