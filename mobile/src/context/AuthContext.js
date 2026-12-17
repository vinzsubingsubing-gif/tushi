import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest, clearToken, getToken, saveToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const loadSession = async () => {
    try {
      const token = await getToken();
      if (!token) {
        setUser(null);
        setStats(null);
        return;
      }
      const res = await apiRequest('/profile');
      setUser(res.user);
      setStats(res.stats);
    } catch {
      await clearToken();
      setUser(null);
      setStats(null);
    } finally {
      setInitializing(false);
    }
  };

  useEffect(() => {
    loadSession();
  }, []);

  const login = async (email, password) => {
    const res = await apiRequest('/login', {
      method: 'POST',
      body: { email, password },
    });
    await saveToken(res.token);
    setUser(res.user);
    return res;
  };

  const register = async (payload) => {
    const res = await apiRequest('/register', {
      method: 'POST',
      body: payload,
    });
    await saveToken(res.token);
    setUser(res.user);
    return res;
  };

  const refreshProfile = async () => {
    const res = await apiRequest('/profile');
    setUser(res.user);
    setStats(res.stats);
    return res;
  };

  const updateProfile = async (payload) => {
    const res = await apiRequest('/profile', {
      method: 'PUT',
      body: payload,
    });
    setUser(res.user);
    setStats(res.stats);
    return res;
  };

  const logout = async () => {
    try {
      await apiRequest('/logout', { method: 'POST' });
    } catch {
      // Ignore network errors when clearing local session
    } finally {
      await clearToken();
      setUser(null);
      setStats(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        stats,
        initializing,
        login,
        register,
        logout,
        refreshProfile,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
