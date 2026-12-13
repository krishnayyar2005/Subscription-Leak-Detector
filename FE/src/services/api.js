import axios from 'axios';
import { clearAuth, getToken } from '../utils/storage.js';

// Set VITE_API_URL in frontend/.env, e.g. http://localhost:8080/api for local development.
export const API_URL =
  import.meta.env.VITE_API_URL || 'https://render-919w.onrender.com/api';

// Registered by AuthContext so 401 responses trigger a clean SPA redirect instead of hard-coding navigation here.
let unauthorizedHandler = null;

export function setUnauthorizedHandler(fn) {
  unauthorizedHandler = typeof fn === 'function' ? fn : null;
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

// `validateStatus: () => true` makes Axios resolve for every HTTP status so our code
// (not exceptions) decides what an error is, which keeps the `{ ok, status, data }` contract.
// The 30 s timeout is generous because the free Render backend can take ~30 s to wake up.
const client = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
  validateStatus: () => true,
});

// Attach JWT Bearer token before every outgoing request when one is stored.
client.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired/invalid tokens globally on 401 responses from protected endpoints.
client.interceptors.response.use((response) => {
  const config = response.config || {};
  const url = config.url || '';
  const authHeader =
    config.headers &&
    (typeof config.headers.get === 'function'
      ? config.headers.get('Authorization')
      : config.headers.Authorization);

  if (
    response.status === 401 &&
    authHeader &&
    !url.startsWith('/auth/login') &&
    !url.startsWith('/auth/register')
  ) {
    clearAuth();
    if (unauthorizedHandler) {
      unauthorizedHandler();
    } else {
      window.location.assign('/login');
    }
  }

  return response;
});

// Async helper to make API requests using Axios; never throws, always returns { ok, status, data }.
export async function apiRequest(path, method = 'GET', body = null) {
  try {
    const res = await client.request({
      url: path,
      method,
      data: body ?? undefined,
    });

    return {
      ok: res.status >= 200 && res.status < 300,
      status: res.status,
      data: isPlainObject(res.data) ? res.data : {},
    };
  } catch {
    // Network failure or timeout when the backend cannot be reached.
    return {
      ok: false,
      status: 0,
      data: {
        message: 'Cannot reach server. Is the backend running?',
      },
    };
  }
}
