import { initializeApp } from 'firebase/app';
import { connectFunctionsEmulator, getFunctions } from 'firebase/functions';

const firebaseApp = initializeApp({
  apiKey: 'demo-api-key',
  authDomain: 'demo-firebase-task.firebaseapp.com',
  projectId: 'demo-firebase-task',
  appId: 'demo-app-id'
});

const functions = getFunctions(firebaseApp, 'europe-west1');
connectFunctionsEmulator(functions, '127.0.0.1', 5001);

export { functions };
