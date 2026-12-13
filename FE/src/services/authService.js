import { apiRequest } from './api.js';

// POST /auth/login -> 200 { message, token, user: { id, name, email } }; errors return { message }.
export function loginUser({ email, password }) {
  return apiRequest('/auth/login', 'POST', { email, password });
}

// POST /auth/register -> 201 { message, user: { id, name, email } } (no token issued; user logs in after registering).
export function registerUser({ name, email, password }) {
  return apiRequest('/auth/register', 'POST', { name, email, password });
}
