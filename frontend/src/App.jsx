import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import SubscriptionsPage from './pages/SubscriptionsPage.jsx';
import OverlapsPage from './pages/OverlapsPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import BudgetPage from './pages/BudgetPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';

/*
  Client-side route table mapping each SPA path to the old multi-page HTML file it replaces:

  Public routes:
  - "/"              -> public landing page (replaces old_frontend/index/index.html)
  - "/login"         -> authentication / signup page (replaces old_frontend/login/login.html)

  Protected routes (require valid token + session via ProtectedRoute and share TopNav via AppLayout):
  - "/dashboard"     -> overview & leak summary (replaces old_frontend/dashboard/dashboard.html)
  - "/subscriptions" -> subscription list & CRUD (replaces old_frontend/subscription/subscription.html)
  - "/overlaps"      -> duplicate & overlap detection (replaces old_frontend/overlaps/index.html)
  - "/reports"       -> spending analytics & exports (replaces old_frontend/reports/reports.html)
  - "/budget"        -> monthly budget caps (replaces old_frontend/budget/budget.html)
  - "/calendar"      -> renewal billing calendar (replaces old_frontend/calendar/calendar.html)
*/
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/overlaps" element={<OverlapsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
