import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

// Route guard for authenticated pages; mirrors the old session check in old_frontend/js/script.js.
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    // Use `replace` so the browser Back button does not bounce between the protected page and /login.
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
