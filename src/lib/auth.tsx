import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Patient } from "./types";
import { clearToken, getToken, login as apiLogin, meGetSelf, setToken } from "./api";

interface AuthContextValue {
  patient: Patient | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }
    meGetSelf()
      .then(setPatient)
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const { token, patient } = await apiLogin(email, password);
    setToken(token);
    setPatient(patient);
  }

  function logout() {
    clearToken();
    setPatient(null);
  }

  return <AuthContext.Provider value={{ patient, loading, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
