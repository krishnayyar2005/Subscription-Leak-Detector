import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

// Convenience hook to access auth state and actions; guards against missing AuthProvider.
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
