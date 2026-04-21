import React, { createContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { auth } from '../services/firebaseConfig';
import { setLocalData, getLocalData } from '../services/storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Exam requirement: Checking auth state
  useEffect(() => {
    let unsubscribe;
    if (auth) {
      unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
          setUser({ uid: user.uid, email: user.email });
        } else {
          setUser(null);
        }
        setIsLoading(false);
      });
    } else {
      // Mock flow if Firebase init failed
      checkMockAuth();
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const checkMockAuth = async () => {
    const mockUser = await getLocalData('mockUser');
    if (mockUser) setUser(mockUser);
    setIsLoading(false);
  };

  const login = async (email, password) => {
    if (auth) {
      return signInWithEmailAndPassword(auth, email, password);
    } else {
      // Mock login validation
      if(email && password) {
        const u = { uid: 'mock-123', email };
        setUser(u);
        await setLocalData('mockUser', u);
      } else {
        throw new Error("Invalid mock credentials");
      }
    }
  };

  const register = async (email, password) => {
    if (auth) {
      return createUserWithEmailAndPassword(auth, email, password);
    } else {
       // Mock signup validation
       if(email && password) {
         const u = { uid: 'mock-123', email };
         setUser(u);
         await setLocalData('mockUser', u);
       } else {
         throw new Error("Invalid mock credentials");
       }
    }
  };

  const logout = async () => {
    if (auth) {
      return signOut(auth);
    } else {
      setUser(null);
      await setLocalData('mockUser', null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
