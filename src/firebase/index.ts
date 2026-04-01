'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

/**
 * Initializes Firebase with a preference for the provided config object 
 * to ensure consistency across development environments.
 */
export function initializeFirebase() {
  const apps = getApps();
  if (apps.length > 0) {
    return getSdks(getApp());
  }

  let firebaseApp: FirebaseApp;
  
  // In development environments, we prefer the explicit config to avoid 
  // misconfiguration from stale environment variables.
  if (process.env.NODE_ENV === 'development') {
    firebaseApp = initializeApp(firebaseConfig);
  } else {
    try {
      // Attempt to initialize via environment variables (App Hosting standard)
      firebaseApp = initializeApp();
    } catch (e) {
      console.warn('Automatic initialization failed. Falling back to config object.', e);
      firebaseApp = initializeApp(firebaseConfig);
    }
  }

  return getSdks(firebaseApp);
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
