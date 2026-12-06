// LocalStorage keys shared across the app (matches old_frontend/js/api.js).
export const TOKEN_KEY = 'essara_token';
export const SESSION_KEY = 'essara_session';

// Returns the stored JWT token string, or null if missing/inaccessible.
export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

// Persists the JWT token string after a successful login.
export function setToken(token) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Ignore storage errors (e.g., private browsing).
  }
}

// Returns the parsed user session object ({ id, name, email }), or null if missing or invalid JSON.
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

// Persists the user session object as JSON.
export function setSession(session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage errors.
  }
}

// Removes both auth token and cached session metadata on logout or 401.
export function clearAuth() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors.
  }
}
