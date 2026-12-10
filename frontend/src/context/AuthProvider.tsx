import { useState, type ReactNode } from 'react';
import { AuthContext } from './authContext';
import { authApi } from '../services/authApi';
import { sessionStore } from '../services/sessionStore';
import type { LoginCredentials, RegisterData, Session } from '../types/auth';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // Se lee una sola vez al arrancar: así la sesión sobrevive a una recarga de la página.
  const [session, setSession] = useState<Session | null>(() => sessionStore.loadSession());

  const login = async (credentials: LoginCredentials) => {
    const newSession = await authApi.login(credentials);
    sessionStore.saveSession(newSession);
    setSession(newSession);
  };

  // Tras crear la cuenta se inicia sesión directamente: el usuario no repite sus datos.
  const register = async (data: RegisterData) => {
    await authApi.register(data);
    await login({ email: data.email, password: data.password });
  };

  const logout = () => {
    sessionStore.clearSession();
    setSession(null);
  };

  const user = session?.user ?? null;
  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
