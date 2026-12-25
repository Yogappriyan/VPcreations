import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { auth, isFirebaseConfigured, ADMIN_EMAIL } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  authMode: 'firebase' | 'demo';
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  loading: true,
  loginWithGoogle: async () => ({ success: false }),
  login: async () => ({ success: false }),
  logout: async () => {},
  authMode: 'firebase'
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const firebaseActive = !!(auth && isFirebaseConfigured());
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (firebaseActive) {
      return !!(auth?.currentUser && auth.currentUser.email?.toLowerCase() === ADMIN_EMAIL);
    }
    return localStorage.getItem('vp_admin_authenticated') === 'true';
  });
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'firebase' | 'demo'>(firebaseActive ? 'firebase' : 'demo');

  useEffect(() => {
    if (auth && isFirebaseConfigured()) {
      setAuthMode('firebase');
      // Never trust legacy localStorage admin flag when real Firebase Auth is active
      localStorage.removeItem('vp_admin_authenticated');

      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          if (firebaseUser.email?.toLowerCase() === ADMIN_EMAIL) {
            setUser(firebaseUser);
            setIsAdmin(true);
          } else {
            // Unauthorized Google account signed in - sign out immediately
            try {
              await fbSignOut(auth);
            } catch {
              // ignore
            }
            setUser(null);
            setIsAdmin(false);
          }
        } else {
          setUser(null);
          setIsAdmin(false);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      setAuthMode('demo');
      const localAuth = localStorage.getItem('vp_admin_authenticated') === 'true';
      setIsAdmin(localAuth);
      setLoading(false);
    }
  }, []);

  const loginWithGoogle = async (): Promise<{ success: boolean; error?: string }> => {
    if (!auth || !isFirebaseConfigured()) {
      return { success: false, error: 'Firebase authentication is not initialized.' };
    }

    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const credential = await signInWithPopup(auth, provider);
      const signedInEmail = credential.user.email?.toLowerCase() || '';

      if (signedInEmail !== ADMIN_EMAIL) {
        await fbSignOut(auth);
        setUser(null);
        setIsAdmin(false);
        return {
          success: false,
          error: `Access denied for "${credential.user.email || 'unknown'}". Please sign in with ${ADMIN_EMAIL}.`
        };
      }

      setUser(credential.user);
      setIsAdmin(true);
      return { success: true };
    } catch (err: any) {
      if (err?.code === 'auth/popup-closed-by-user') {
        return { success: false, error: 'Sign-in popup was closed before completing authentication.' };
      }
      if (err?.code === 'auth/cancelled-popup-request') {
        return { success: false, error: 'Sign-in request was cancelled. Please try again.' };
      }
      return { success: false, error: err?.message || 'Google Sign-In failed. Please try again.' };
    }
  };

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    if (auth && isFirebaseConfigured()) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, pass);
        if (userCredential.user.email?.toLowerCase() !== ADMIN_EMAIL) {
          await fbSignOut(auth);
          return { success: false, error: `Access denied. Only ${ADMIN_EMAIL} is authorized.` };
        }
        setUser(userCredential.user);
        setIsAdmin(true);
        return { success: true };
      } catch (err: any) {
        return { success: false, error: err?.message || 'Use Google Sign-In with your authorized owner account.' };
      }
    }

    if (
      (email.toLowerCase() === ADMIN_EMAIL || email.toLowerCase() === 'admin@vpcreations.com') &&
      (pass === 'admin123' || pass === 'vpcreations2026' || pass === 'admin')
    ) {
      setIsAdmin(true);
      localStorage.setItem('vp_admin_authenticated', 'true');
      return { success: true };
    }

    return {
      success: false,
      error: `Invalid credentials. Use '${ADMIN_EMAIL}'.`
    };
  };

  const logout = async () => {
    if (auth && isFirebaseConfigured()) {
      try {
        await fbSignOut(auth);
      } catch (e) {
        console.error(e);
      }
    }
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('vp_admin_authenticated');
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, loginWithGoogle, login, logout, authMode }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
