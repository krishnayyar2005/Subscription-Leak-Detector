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

// GET /subscriptions -> { count, subscriptions: [...] }; returns mapped list or [] on failure.
export async function fetchSubscriptions() {
  const result = await apiRequest('/subscriptions', 'GET');
  if (result.ok && result.data && result.data.subscriptions) {
    return result.data.subscriptions.map(mapSubscription);
  }
  const errorMsg =
    result.data && result.data.message
      ? result.data.message
      : 'Failed to load subscriptions';
  console.error('fetchSubscriptions error:', errorMsg);
  return [];
}

// GET /subscriptions/analysis -> server-side spending & overlap analysis, or empty default object on failure.
export async function fetchAnalysis() {
  const result = await apiRequest('/subscriptions/analysis', 'GET');
  if (result.ok && result.data) {
    return result.data;
  }
  const errorMsg =
    result.data && result.data.message
      ? result.data.message
      : 'Failed to load analysis';
  console.error('fetchAnalysis error:', errorMsg);
  return EMPTY_ANALYSIS;
}

// POST /subscriptions -> 201 { message, subscription }
export function createSubscription(payload) {
  return apiRequest('/subscriptions', 'POST', payload);
}

// DELETE /subscriptions/:id -> { message }
export function deleteSubscription(id) {
  return apiRequest(`/subscriptions/${id}`, 'DELETE');
}
