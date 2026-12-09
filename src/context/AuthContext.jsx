import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  function requireFirebase() {
    if (!auth) {
      throw new Error("Configura Firebase en el archivo .env para usar esta función.");
    }
  }

  async function login(email, password) {
    requireFirebase();
    return signInWithEmailAndPassword(auth, email, password);
  }

  async function register(email, password) {
    requireFirebase();
    return createUserWithEmailAndPassword(auth, email, password);
  }

  async function logout() {
    requireFirebase();
    return signOut(auth);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
