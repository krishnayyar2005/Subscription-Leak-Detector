import { apiRequest } from './api.js';

// GET /budget -> { ok, budget } (number | null), or { ok: false, message } on failure.
export async function fetchBudget() {
  const res = await apiRequest('/budget');
  if (res.ok) {
    const raw = res.data?.budget;
    const budget = typeof raw === 'number' && Number.isFinite(raw) ? raw : null;
    return { ok: true, budget };
  }
  return {
    ok: false,
    message: res.data?.message || 'Failed to load budget',
  };
}

// PUT /budget with { budget } -> { ok: true, budget } or { ok: false, message }.
export async function updateBudget(valueUsd) {
  const res = await apiRequest('/budget', 'PUT', { budget: valueUsd });
  if (res.ok) {
    return { ok: true, budget: res.data.budget };
  }

  const errors = res.data?.errors;
  const message =
    Array.isArray(errors) && errors.length > 0
      ? errors.join(' ')
      : res.data?.message || 'Failed to save budget';

  return { ok: false, message };
}
