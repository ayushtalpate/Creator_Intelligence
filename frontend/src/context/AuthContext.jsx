import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEMO_USER } from '../data/channelDemo';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

const TOKEN_KEY = 'creatorpulse_access_token';
const USER_KEY = 'creatorpulse_user';
const ONBOARDED_KEY = 'creatorpulse_onboarded';
const DEMO_FLAG_KEY = 'creatorpulse_demo_session';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore invalid JSON
    }
    // Start in Demo Preview Session when VITE_DEMO_MODE is enabled and no explicit logout happened
    const demoDisabled = localStorage.getItem(DEMO_FLAG_KEY) === 'false';
    if (!demoDisabled && import.meta.env.VITE_DEMO_MODE !== 'false') {
      return DEMO_USER;
    }
    return null;
  });
  const [isDemoMode, setIsDemoMode] = useState(() => {
    const hasJwt = Boolean(localStorage.getItem(TOKEN_KEY));
    if (hasJwt) return false;
    return localStorage.getItem(DEMO_FLAG_KEY) !== 'false';
  });
  const [onboarded, setOnboarded] = useState(
    () => localStorage.getItem(ONBOARDED_KEY) !== 'false'
  );
  const [loading, setLoading] = useState(false);

  const isAuthenticated = Boolean(token || (isDemoMode && user));

  const persistSession = useCallback((nextToken, nextUser, demo = false) => {
    if (nextToken) {
      localStorage.setItem(TOKEN_KEY, nextToken);
      setToken(nextToken);
    } else {
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
    }
    if (nextUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
    }
    setIsDemoMode(demo);
    localStorage.setItem(DEMO_FLAG_KEY, demo ? 'true' : 'false');
  }, []);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await authService.login(credentials);
      persistSession(data.token, data.user, data.isDemo ?? false);
      return { ok: true, isDemo: data.isDemo ?? false };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const data = await authService.register(payload);
      persistSession(data.token, data.user, data.isDemo ?? false);
      setOnboarded(false);
      localStorage.setItem(ONBOARDED_KEY, 'false');
      return { ok: true, isDemo: data.isDemo ?? false };
    } finally {
      setLoading(false);
    }
  };

  const enterDemoMode = useCallback(() => {
    persistSession(null, DEMO_USER, true);
    setOnboarded(true);
    localStorage.setItem(ONBOARDED_KEY, 'true');
  }, [persistSession]);

  const completeOnboarding = useCallback((profileUpdates = {}) => {
    setOnboarded(true);
    localStorage.setItem(ONBOARDED_KEY, 'true');
    setUser((prev) => {
      const updated = { ...(prev || DEMO_USER), ...profileUpdates };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateUserProfile = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...(prev || DEMO_USER), ...updates };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.setItem(DEMO_FLAG_KEY, 'false');
    setToken(null);
    setUser(null);
    setIsDemoMode(false);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };
    window.addEventListener('creatorpulse:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('creatorpulse:unauthorized', handleUnauthorized);
  }, [logout]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isDemoMode,
        onboarded,
        loading,
        login,
        register,
        logout,
        enterDemoMode,
        completeOnboarding,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
