import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBoJ9Ie-KcVQLl4HIX_s3AqnWHBtF0kkGk',
  authDomain: 'study-buddy-7a5fb.firebaseapp.com',
  projectId: 'study-buddy-7a5fb',
  storageBucket: 'study-buddy-7a5fb.firebasestorage.app',
  messagingSenderId: '946993691178',
  appId: '1:946993691178:web:997dc1e898d657a3ef2153',
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
