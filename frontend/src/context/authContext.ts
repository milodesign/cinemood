import { createContext } from 'react';
import type { LoginCredentials, RegisterData, User } from '../types/auth';

export interface AuthContextValue {
  user: User | null;
  isAdmin: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

// null indica que se está usando fuera de <AuthProvider>; useAuth lo detecta.
export const AuthContext = createContext<AuthContextValue | null>(null);
