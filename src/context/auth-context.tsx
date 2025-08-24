'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { auth, signInWithEmail, signUpWithEmail, firebaseSignOut } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import type { LoginCredentials, SignUpCredentials } from '@/lib/types';


interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signUp: (credentials: SignUpCredentials) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const signIn = async (credentials: LoginCredentials) => {
    setLoading(true);
    try {
      await signInWithEmail(credentials.email, credentials.password);
    } catch (error: any) {
      console.error("Error signing in: ", error);
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: error.message || 'Failed to sign in. Please check your credentials.',
      });
      // Rethrow to be caught in the form
      throw error;
    } finally {
       // onAuthStateChanged will handle setting the user and loading state
    }
  };

  const signUp = async (credentials: SignUpCredentials) => {
    setLoading(true);
    try {
      await signUpWithEmail(credentials.email, credentials.password);
    } catch (error: any) {
      console.error("Error signing up: ", error);
      toast({
        variant: 'destructive',
        title: 'Sign Up Error',
        description: error.message || 'Failed to create an account. Please try again.',
      });
       // Rethrow to be caught in the form
       throw error;
    } finally {
      // onAuthStateChanged will handle setting the user and loading state
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut();
    } catch (error) {
        console.error("Error signing out: ", error);
        toast({
            variant: 'destructive',
            title: 'Sign Out Error',
            description: 'Failed to sign out. Please try again.',
        });
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
