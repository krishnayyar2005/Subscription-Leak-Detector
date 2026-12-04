import { clearAuth, getToken } from '../utils/storage.js';

// Set VITE_API_URL in frontend/.env, e.g. http://localhost:8080/api for local development.
export const API_URL =
  import.meta.env.VITE_API_URL || 'https://render-919w.onrender.com/api';

// Registered by AuthContext (Step 8) so 401 responses trigger a clean SPA redirect instead of hard-coding navigation here.
let unauthorizedHandler = null;

export function setUnauthorizedHandler(fn) {
  unauthorizedHandler = typeof fn === 'function' ? fn : null;
}

// Async helper to make API requests using fetch; never throws, always returns { ok, status, data }.
export async function apiRequest(path, method = 'GET', body = null) {
  const headers = {
    'Content-Type': 'application/json',
  };

  // Attach JWT Bearer token when available.
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  // Only attach a JSON body when one is provided.
  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_URL}${path}`, options);

    // Parse JSON response body, falling back to {} if the response has no valid JSON.
    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    // If a token was sent on a protected endpoint and the server returns 401, clear auth and redirect to login.
    if (
      response.status === 401 &&
      token &&
      !path.startsWith('/auth/login') &&
      !path.startsWith('/auth/register')
    ) {
      clearAuth();
      if (unauthorizedHandler) {
        unauthorizedHandler();
      } else {
        window.location.assign('/login');
      }
    }

    return {
      ok: response.ok,
      status: response.status,
      data,
    };
  } catch {
    // Network error or unreachable backend server.
    return {
      ok: false,
      status: 0,
      data: {
        message: 'Cannot reach server. Is the backend running?',
      },
    };
  }
}
