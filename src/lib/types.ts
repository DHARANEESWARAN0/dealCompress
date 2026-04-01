
import type { User as FirebaseUser } from 'firebase/auth';

export interface UserProfile {
  id: string;
  email: string | null;
  name: string | null;
  photoURL: string | null;
  createdAt: string;
  updatedAt: string;
  preferences?: string;
}

export interface AuthContextType {
  user: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  updateUserProfile: (name: string, photoURL: string) => Promise<void>;
}

export interface ProductDeal {
  id: string;
  name: string;
  description: string;
  price: number;
  store: string;
  imageUrl: string;
  imageHint: string;
  gallery?: { imageUrl: string; imageHint: string }[];
  specifications?: Record<string, string>;
  logoUrl?: string;
  logoHint?: string;
  isBestDeal?: boolean;
  url: string;
  category?: string;
  currency?: string;
  availabilityStatus?: string;
  source?: 'firestore' | 'api';
}

export interface PriceComparison {
  store: string;
  price: number;
  url: string;
}

export interface TravelDeal {
  mode: 'Flight' | 'Train' | 'Bus';
  from: string;
  to: string;
  price: number;
  duration: string;
  brand: string;
  rating: number;
}
