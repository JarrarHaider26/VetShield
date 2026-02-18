import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDpQCmF6Ig1qxL9f-YU5vIzCdrSvTGyLGw",
  authDomain: "vetshield-e0e2c.firebaseapp.com",
  projectId: "vetshield-e0e2c",
  storageBucket: "vetshield-e0e2c.firebasestorage.app",
  messagingSenderId: "228064298686",
  appId: "1:228064298686:web:d4fbe68e3700ea357d00ef",
  measurementId: "G-4NWZBGGSNF"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
export const storage = getStorage(app);

// Export app as default
export default app;
