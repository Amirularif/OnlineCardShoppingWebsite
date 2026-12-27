import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { LoginRequest, RegisterRequest, User } from '../interfaces/user';
import * as authService from '../services/authService';

interface AuthContextValue {
  user: User | null;
  loading: boolean; // true while we check if someone is already logged in
  login: (request: LoginRequest) => Promise<void>;
  register: (request: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Shares the logged-in user with every page
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    authService
      .restoreSession()
      .then((savedUser) => {
        if (!ignore) setUser(savedUser);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const login = async (request: LoginRequest) => {
    setUser(await authService.login(request));
  };

  // Create the account, then log in straight away
  const register = async (request: RegisterRequest) => {
    await authService.register(request);
    await login({ login: request.username, password: request.password });
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside AuthProvider');
  return auth;
}
