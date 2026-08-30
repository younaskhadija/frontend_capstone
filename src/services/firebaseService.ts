import { getApp, getApps, initializeApp } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type Unsubscribe,
  type User,
  type UserCredential,
} from 'firebase/auth'
import { get, getDatabase, ref, remove, set } from 'firebase/database'
import type { Product } from '../types/product'

type AuthStateCallback = (user: User | null) => void

const firebaseConfig = {
  apiKey: "AIzaSyDbc4TxpvK5k34h3201-Ij3cdfGSmn6YMM",
  authDomain: "frontend-capstone-8ffff.firebaseapp.com",
  databaseURL: "https://frontend-capstone-8ffff-default-rtdb.firebaseio.com",
  projectId: "frontend-capstone-8ffff",
  storageBucket: "frontend-capstone-8ffff.firebasestorage.app",
  messagingSenderId: "1022373047662",
  appId: "1:1022373047662:web:019aa2b350e07ece3a657f"
}

const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)

export const auth = getAuth(firebaseApp)
export const database = getDatabase(firebaseApp)

export function registerCustomer(email: string, password: string): Promise<UserCredential> {
  return createUserWithEmailAndPassword(auth, email, password)
}

export function loginCustomer(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password)
}

export function logoutCustomer(): Promise<void> {
  return signOut(auth)
}

export function onAuthStateChanged(callback: AuthStateCallback): Unsubscribe {
  return firebaseOnAuthStateChanged(auth, callback)
}

export function addToWishlist(userId: string, product: Product): Promise<void> {
  return set(ref(database, `users/${userId}/wishlist/${product.id}`), product)
}

export function removeFromWishlist(userId: string, productId: number): Promise<void> {
  return remove(ref(database, `users/${userId}/wishlist/${productId}`))
}

export async function getWishlist(userId: string): Promise<Product[]> {
  const snapshot = await get(ref(database, `users/${userId}/wishlist`))

  if (!snapshot.exists()) {
    return []
  }

  return Object.values(snapshot.val() as Record<string, Product>)
}
