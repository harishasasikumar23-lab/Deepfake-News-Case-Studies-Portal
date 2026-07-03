import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isReady: boolean;
  isAdmin: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Logout function
  const logout = useCallback(() => {
    localStorage.removeItem('df_token');
    setToken(null);
    setUser(null);
  }, []);

  // Login helper
  const login = useCallback((newToken: string, newUser: User) => {
    localStorage.setItem('df_token', newToken);
    setToken(newToken);
    setUser(newUser);
  }, []);

  // Fetch current user on start if token exists
  useEffect(() => {
    async function loadUser() {
      const savedToken = localStorage.getItem('df_token');
      if (!savedToken) {
        setIsReady(true);
        return;
      }

      setToken(savedToken);

      try {
        const response = await fetch('/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${savedToken}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          // Token expired or invalid
          logout();
        }
      } catch (err) {
        console.error('Failed to load user', err);
        // Do not log out on network failures, just let them remain as offline-mode state if needed
      } finally {
        setIsReady(true);
      }
    }

    loadUser();
  }, [logout]);

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, token, isReady, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
