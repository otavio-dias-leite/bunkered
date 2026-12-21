/// <reference types="vite/client" />
import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  collection,
  doc,
  getDocs,
  getFirestore,
  setDoc,
  type Firestore,
} from 'firebase/firestore';

export interface CloudProjectRecord {
  id: string;
  name: string;
  template: string;
  renderer: string;
  updatedAt: string;
  sceneNodes?: unknown[];
}

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

export function getFirebaseDb(): Firestore | null {
  if (!isFirebaseConfigured()) return null;
  if (!app) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  }
  return db;
}

export async function saveProjectToFirebase(project: CloudProjectRecord): Promise<boolean> {
  const firestore = getFirebaseDb();
  if (!firestore) return false;
  try {
    await setDoc(doc(firestore, 'otv_projects', project.id), {
      ...project,
      updatedAt: new Date().toISOString(),
    });
    return true;
  } catch {
    return false;
  }
}

export async function loadProjectsFromFirebase(): Promise<CloudProjectRecord[]> {
  const firestore = getFirebaseDb();
  if (!firestore) return [];
  try {
    const snap = await getDocs(collection(firestore, 'otv_projects'));
    return snap.docs.map((d) => d.data() as CloudProjectRecord);
  } catch {
    return [];
  }
}
