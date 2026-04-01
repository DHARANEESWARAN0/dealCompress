'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import type { AuthContextType, UserProfile } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useRouter, usePathname } from 'next/navigation';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthContextProvider({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading: loading } = useUser();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const auth = useAuth();
  const db = useFirestore();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const handleUserProfile = async (firebaseUser: any, additionalInfo: { name?: string } = {}) => {
    try {
      if (!db || !firebaseUser) return null;
      const userRef = doc(db, 'users', firebaseUser.uid);
      const userDoc = await getDoc(userRef);
      
      const now = new Date().toISOString();
      let finalProfile: UserProfile;

      if (userDoc.exists()) {
        const existingData = userDoc.data();
        finalProfile = {
          ...existingData,
          id: firebaseUser.uid,
          email: firebaseUser.email || existingData.email,
          name: additionalInfo.name || firebaseUser.displayName || existingData.name || 'User',
          photoURL: firebaseUser.photoURL || existingData.photoURL,
          updatedAt: now,
        } as UserProfile;
        
        await setDoc(userRef, finalProfile, { merge: true });
      } else {
        finalProfile = {
          id: firebaseUser.uid,
          email: firebaseUser.email || '',
          name: additionalInfo.name || firebaseUser.displayName || 'User',
          photoURL: firebaseUser.photoURL || null,
          createdAt: now,
          updatedAt: now,
        };
        
        await setDoc(userRef, finalProfile, { merge: true });
      }
      setUserProfile(finalProfile);
      return finalProfile;
    } catch (error) {
      console.error("Error managing user profile:", error);
      return null;
    }
  };

  // Handle Google Redirect Result on mount
  useEffect(() => {
    if (!auth) return;
    
    const checkRedirect = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result?.user) {
          await handleUserProfile(result.user);
          toast({
            title: 'Welcome!',
            description: "Successfully signed in with Google.",
          });
          router.push('/');
        }
      } catch (error: any) {
        if (error.code === 'auth/operation-not-allowed') {
          toast({
            title: 'Sign-in Disabled',
            description: 'Please enable Google Sign-In in your Firebase Console.',
            variant: 'destructive',
          });
        }
      }
    };
    
    checkRedirect();
  }, [auth, router, toast]);

  // Centralized redirect logic: If user is logged in and on an auth page, go home.
  useEffect(() => {
    if (!loading && user && (pathname === '/login' || pathname === '/signup')) {
      router.push('/');
    }
  }, [user, loading, pathname, router]);

  useEffect(() => {
    if (user) {
      handleUserProfile(user);
    } else {
      setUserProfile(null);
    }
  }, [user]);

  const signUpWithEmail = async (email:string, password:string, name: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      await handleUserProfile(userCredential.user, { name });
      toast({
        title: 'Account Created!',
        description: 'Welcome to DealCompass!',
      });
      router.push('/');
    } catch(error: any) {
      let message = 'Failed to create an account.';
      if (error.code === 'auth/email-already-in-use') {
        message = 'This email is already registered.';
      } else if (error.code === 'auth/operation-not-allowed') {
        message = 'Enable Email/Password sign-in in the Firebase Console.';
      }
      toast({
        title: 'Signup Failed',
        description: message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  const signInWithEmail = async (email:string, password:string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: 'Welcome back!',
        description: "Successfully logged in.",
      });
      router.push('/');
    } catch(error: any) {
      let message = 'An unexpected error occurred.';
      if (error.code === 'auth/invalid-credential') {
        message = 'Invalid email or password.';
      } else if (error.code === 'auth/operation-not-allowed') {
        message = 'Enable Email/Password sign-in in the Firebase Console.';
      }
      toast({
        title: 'Login Failed',
        description: message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      // Try popup first
      const result = await signInWithPopup(auth, provider);
      await handleUserProfile(result.user);
      toast({
        title: 'Welcome!',
        description: "Successfully signed in with Google.",
      });
      router.push('/');
    } catch (error: any) {
      if (error.code === 'auth/popup-blocked' || error.code === 'auth/popup-closed-by-user') {
        // Fallback to redirect if popup fails or is blocked
        await signInWithRedirect(auth, provider);
      } else if (error.code === 'auth/operation-not-allowed') {
        toast({
          title: 'Sign-in Disabled',
          description: 'Enable Google Sign-In in your Firebase Console.',
          variant: 'destructive',
        });
      } else if (error.code === 'auth/unauthorized-domain') {
        toast({
          title: 'Unauthorized Domain',
          description: 'Add this domain to "Authorized Domains" in Firebase Console Settings.',
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Google Sign-In Error',
          description: error.message || 'Failed to sign in with Google.',
          variant: 'destructive',
        });
      }
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to sign out.',
        variant: 'destructive',
      });
    }
  };

  const updateUserProfile = async (name: string, photoURL: string) => {
    if (!user || !db) return;
    try {
      await updateProfile(user, { displayName: name, photoURL });
      const userRef = doc(db, 'users', user.uid);
      const now = new Date().toISOString();
      const newProfileData = {
        name,
        photoURL,
        updatedAt: now,
      };
      await setDoc(userRef, newProfileData, { merge: true });
      setUserProfile((prev) => prev ? { ...prev, ...newProfileData } : null);
      toast({ title: 'Profile Updated', description: 'Your profile has been updated successfully.' });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message || 'Failed to update profile.', variant: 'destructive' });
      throw error;
    }
  };

  const value = {
    user: user || null,
    userProfile,
    loading,
    signInWithGoogle,
    logout,
    signUpWithEmail,
    signInWithEmail,
    updateUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuthContext = () => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthContextProvider');
  }
  return context;
};
