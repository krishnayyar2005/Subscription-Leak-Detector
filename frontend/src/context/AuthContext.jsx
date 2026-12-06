import { useCallback, useEffect, useMemo, useState } from 'react';
import { setUnauthorizedHandler } from '../services/api.js';
import { loginUser, registerUser } from '../services/authService.js';
import {
  clearAuth,
  getSession,
  getToken,
  SESSION_KEY,
  setSession,
  setToken,
  TOKEN_KEY,
} from '../utils/storage.js';
import { AuthContext } from './contexts.js';

// Reads initial session state synchronously so there is no flash of logged-out state on reload.
function loadInitialUser() {
  const session = getSession();
  const token = getToken();

  // If a session exists without a JWT token, wipe the stale session (matches old_frontend/js/script.js).
  if (session && !token) {
    clearAuth();
    return null;
  }

  if (session && token) {
    return session;
  }

  return null;
}

// Provides global authentication state and actions (login, register, logout) to the app.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadInitialUser);

  // Register a 401 handler so expired tokens clear React state immediately.
  // ProtectedRoute will then redirect to /login because `user` becomes null.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearAuth();
      setUser(null);
    });

    // Sync auth state across browser tabs if the user logs out in another tab.
    const handleStorageChange = (e) => {
      if (e.key === TOKEN_KEY || e.key === SESSION_KEY || e.key === null) {
        setUser(loadInitialUser());
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      setUnauthorizedHandler(null);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const result = await loginUser({ email, password });
    if (result.ok && result.data && result.data.token && result.data.user) {
      const nextUser = {
        id: result.data.user.id,
        email: result.data.user.email,
        name: result.data.user.name,
      };
      setToken(result.data.token);
      setSession(nextUser);
      setUser(nextUser);
    }
    return result;
  }, []);

  // Registration returns no token; user remains logged out and proceeds to login.
  const register = useCallback(async (name, email, password) => {
    return registerUser({ name, email, password });
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
  }, []);

  // Memoize value so consumers do not re-render unless auth state changes.
  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      register,
      logout,
    }),
    [user, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
