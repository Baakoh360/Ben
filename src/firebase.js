import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

// Your Firebase configuration
// Replace these with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyAsASOWdRPAhsBjHYrgtOHXuLGvhfw_EN8",
  authDomain: "skylink-18d6e.firebaseapp.com",
  projectId: "skylink-18d6e",
  storageBucket: "skylink-18d6e.firebasestorage.app",
  messagingSenderId: "167790613181",
  appId: "1:167790613181:web:e0bde7427be43ca5fb1dd4",
  measurementId: "G-SWX6VPDE1D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Add network timeout and retry logic
auth.settings.appVerificationDisabledForTesting = false;

// Configure Firestore settings for better network handling
const firestoreSettings = {
  cacheSizeBytes: 50 * 1024 * 1024, // 50MB cache
  experimentalForceLongPolling: true, // Better for unstable networks
  useFetchStreams: false // Disable fetch streams for better compatibility
};

export default app; 