// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, googleProvider } from "../services/firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // listen to firebase user
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser || null);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // email/password login
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // google login
  const loginWithGoogle = () => signInWithPopup(auth, googleProvider);

  // signup + update displayName + photo
  const register = async (email, password, name, photoURL) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, {
      displayName: name,
      photoURL: photoURL || "",
    });
    return cred.user;
  };

  // logout
  const logout = () => signOut(auth);

  // forgot password
  const forgotPassword = (email) => sendPasswordResetEmail(auth, email);

  // profile update
  const updateUserProfile = (displayName, photoURL) =>
    updateProfile(auth.currentUser, { displayName, photoURL });

  const value = {
    user,
    loading,
    login,
    loginWithGoogle,
    register,
    logout,
    forgotPassword,
    updateUserProfile,
  };

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
