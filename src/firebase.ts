import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  getFirestore,
  type Firestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      firebaseConfig.appId,
  )
}

let app: FirebaseApp | null = null
let db: Firestore | null = null

export function getFirebaseDb(): Firestore | null {
  if (!isFirebaseConfigured()) return null
  if (!app) {
    app = initializeApp(firebaseConfig)
    db = getFirestore(app)
  }
  return db
}

export type VolunteerStatusDoc = {
  attendanceDays: number
  breakfast: boolean
  lunch: boolean
  dinner: boolean
  kitReceived: boolean
  certificateReceived: boolean
  entryVerified: boolean
}

const COLLECTION = 'volunteer_status'

export async function fetchStatusFromFirestore(
  volunteerId: string,
): Promise<VolunteerStatusDoc | null> {
  const firestore = getFirebaseDb()
  if (!firestore) return null
  const snap = await getDoc(doc(firestore, COLLECTION, volunteerId))
  if (!snap.exists()) return null
  return snap.data() as VolunteerStatusDoc
}

export async function saveStatusToFirestore(
  volunteerId: string,
  status: VolunteerStatusDoc,
): Promise<void> {
  const firestore = getFirebaseDb()
  if (!firestore) return
  await setDoc(doc(firestore, COLLECTION, volunteerId), status, { merge: true })
}

export function subscribeStatusFromFirestore(
  volunteerId: string,
  onData: (status: VolunteerStatusDoc) => void,
  onError?: (err: Error) => void,
): (() => void) | null {
  const firestore = getFirebaseDb()
  if (!firestore) return null
  return onSnapshot(
    doc(firestore, COLLECTION, volunteerId),
    (snap) => {
      if (snap.exists()) onData(snap.data() as VolunteerStatusDoc)
    },
    (err) => onError?.(err),
  )
}
