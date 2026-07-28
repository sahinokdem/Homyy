import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { clearSession, getStoredUser, getToken, saveSession } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser());

  // Verify stored token on boot; keep user fresh
  useEffect(() => {
    if (!getToken()) return;
    api.get('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  // React to interceptor-driven logouts (expired token on any request)
  useEffect(() => {
    const onLogout = () => setUser(null);
    window.addEventListener('homyy:logout', onLogout);
    return () => window.removeEventListener('homyy:logout', onLogout);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login: (token, userDto) => {
        saveSession(token, userDto);
        setUser(userDto);
      },
      logout: () => {
        clearSession();
        setUser(null);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
