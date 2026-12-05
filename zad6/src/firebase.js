import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

// Projekt demo: aplikacja łączy się wyłącznie z lokalnymi emulatorami.
const firebaseConfig = {
  apiKey: 'demo-api-key',
  authDomain: 'demo-zad6.firebaseapp.com',
  projectId: 'demo-zad6',
  storageBucket: 'demo-zad6.appspot.com',
  appId: 'demo-app-id'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const storage = getStorage(app);

connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
connectStorageEmulator(storage, '127.0.0.1', 9199);

// Wspólne hasło trzech stałych użytkowników (uproszczone logowanie).
export const SHARED_PASSWORD = 'haslo123';

// Ścieżka prywatnego katalogu użytkownika w Storage.
export const userFolder = (uid) => `pictures/${uid}`;
