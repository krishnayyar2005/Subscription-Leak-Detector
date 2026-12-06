import { apiRequest } from './api.js';

export const EMPTY_ANALYSIS = {
  summary: { activeCount: 0, monthlyTotal: 0, annualTotal: 0 },
  byCategory: [],
  overlaps: { overlapCount: 0, totalMonthlyLeak: 0, totalAnnualLeak: 0, overlaps: [] },
  leakPercentage: 0,
};

// Convert MongoDB subscription document into the shape expected by the frontend UI.
export function mapSubscription(sub) {
  return {
    id: sub._id,
    name: sub.name || '',
    category: sub.category || 'Other',
    cost: sub.cost ?? 0,
    cycle: sub.cycle || 'Monthly',
    date: sub.renewalDate ? String(sub.renewalDate).slice(0, 10) : '',
    method: sub.paymentMethod || '',
    last4: sub.cardDigits || '',
  };
}

// GET /subscriptions -> { ok, data, message } so hooks can distinguish empty data from request failure.
export async function loadSubscriptions() {
  const result = await apiRequest('/subscriptions', 'GET');
  if (result.ok && result.data && Array.isArray(result.data.subscriptions)) {
    return {
      ok: true,
      data: result.data.subscriptions.map(mapSubscription),
      message: '',
    };
  }
  const message =
    result.data && result.data.message
      ? result.data.message
      : 'Failed to load data';
  return { ok: false, data: [], message };
}

// GET /subscriptions/analysis -> { ok, data, message } with safe EMPTY_ANALYSIS default on failure.
export async function loadAnalysis() {
  const result = await apiRequest('/subscriptions/analysis', 'GET');
  if (result.ok && result.data) {
    return { ok: true, data: result.data, message: '' };
  }
  const message =
    result.data && result.data.message
      ? result.data.message
      : 'Failed to load data';
  return { ok: false, data: EMPTY_ANALYSIS, message };
}

// Thin wrappers preserving the legacy fetchSubscriptions/fetchAnalysis return shape and console.error logging.
export async function fetchSubscriptions() {
  const res = await loadSubscriptions();
  if (!res.ok) {
    console.error('fetchSubscriptions error:', res.message);
  }
  return res.data;
}

export async function fetchAnalysis() {
  const res = await loadAnalysis();
  if (!res.ok) {
    console.error('fetchAnalysis error:', res.message);
  }
  return res.data;
}

// POST /subscriptions -> 201 { message, subscription }
export function createSubscription(payload) {
  return apiRequest('/subscriptions', 'POST', payload);
}

// DELETE /subscriptions/:id -> { message }
export function deleteSubscription(id) {
  return apiRequest(`/subscriptions/${id}`, 'DELETE');
}
