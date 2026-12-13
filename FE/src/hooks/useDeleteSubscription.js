import { useCallback } from 'react';
import { deleteSubscription } from '../services/subscriptionService.js';

// Shared subscription delete confirmation & API call flow (matches old_frontend/js/script.js window.deleteSub).
export function useDeleteSubscription(reload) {
  return useCallback(
    async (sub) => {
      if (!sub) return;
      if (window.confirm(`Are you sure you want to delete ${sub.name}?`)) {
        const res = await deleteSubscription(sub.id);
        if (res.ok) {
          if (reload) await reload();
        } else {
          window.alert(res.data?.message || 'Failed to delete subscription');
        }
      }
    },
    [reload]
  );
}
