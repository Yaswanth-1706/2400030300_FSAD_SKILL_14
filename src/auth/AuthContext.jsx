import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { extractUserId, loginUser, registerUser } from '../api';

const AuthContext = createContext(null);
const STORAGE_KEY = 'loggedInUserId';

export function AuthProvider({ children }) {
  const [userId, setUserId] = useState(() => localStorage.getItem(STORAGE_KEY) || '');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedUserId = localStorage.getItem(STORAGE_KEY);
    if (storedUserId && storedUserId !== userId) {
      setUserId(storedUserId);
    }
    setReady(true);
  }, []);

  const value = useMemo(() => {
    const persistUserId = (nextUserId) => {
      const normalizedUserId = String(nextUserId || '');
      setUserId(normalizedUserId);

      if (normalizedUserId) {
        localStorage.setItem(STORAGE_KEY, normalizedUserId);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }

      return normalizedUserId;
    };

    const handleRegister = async (payload) => {
      const response = await registerUser(payload);
      const nextUserId = extractUserId(response, payload.userId || payload.id);
      return persistUserId(nextUserId);
    };

    const handleLogin = async (payload) => {
      const response = await loginUser(payload);
      const nextUserId = extractUserId(response, payload.userId || payload.id);
      return persistUserId(nextUserId);
    };

    const handleLogout = () => persistUserId('');

    return {
      userId,
      isAuthenticated: Boolean(userId),
      ready,
      register: handleRegister,
      login: handleLogin,
      logout: handleLogout,
      setUserId: persistUserId
    };
  }, [ready, userId]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
