import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { useCurrency } from '../../hooks/useCurrency.js';
import { useTheme } from '../../hooks/useTheme.js';
import { CURRENCIES } from '../../utils/currency.js';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB9VjBNIxNDiZkQvDeIENwyRQ8r7KVx8gFpyPBaQr9JZzwyHj2oAvGMoHg5aT173T0KWjvKGnjR6IV6xe5jjI3OU0DYyvONBmR3rkpf4tHl2JIJ1zXTBVbFx4UAwSlbiJrPlqJNljOeyzF-voI-Q1Zx3Vk4b4lZR9P7kOehH_kZLn6uOk_Sd4I8ThKTlAVyMqQbfumCZnyIe5zpMEGkQVenJAtJqW8WKxZsbnwMQ2MGlB2bZhu0Xyw';

const PROFILE_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDu7pO4kC26aUIRlcST_3q_9tgdE4O20AgoDCcykK1hykCwT9PlJZ79P82wn7hbKMuF5KDRnBiRVUsOjsSDYgv0rfZ_IB5K5DvdpRX1sxq_qt8w56fHgEY0TUeCO6rg7Nl6Qe0Bl5OeeVUJq0ChunOFzMzqqtQeFL_KN-sadm75GqDHiIi3Qc7LKFjcl2n8kF1B6NpCGyDWiZRzCibTEyP3CE-lo-wS6nSuT69lBVoB4NnuUuL2LBo';

const NAV_TABS = [
  { label: 'Overview', to: '/dashboard' },
  { label: 'Subscriptions', to: '/subscriptions' },
  { label: 'Overlaps', to: '/overlaps' },
  { label: 'Reports', to: '/reports' },
  { label: 'Budget', to: '/budget' },
  { label: 'Calendar', to: '/calendar' },
];

const ACTIVE_TAB_CLASS =
  'px-space-md py-1.5 transition-all rounded bg-primary-container text-on-primary font-bold shadow-[2px_2px_0px_var(--shadow-color)] border-2 border-on-surface';
const INACTIVE_TAB_CLASS =
  'px-space-md py-1.5 font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all rounded';
const MOBILE_ACTIVE_TAB_CLASS =
  'w-full px-space-md py-2.5 transition-all rounded bg-primary-container text-on-primary font-bold shadow-[2px_2px_0px_var(--shadow-color)] border-2 border-on-surface';
const MOBILE_INACTIVE_TAB_CLASS =
  'w-full px-space-md py-2.5 font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all rounded';

const CURRENCY_LABELS = {
  USD: 'USD $',
  EUR: 'EUR €',
  GBP: 'GBP £',
  INR: 'INR ₹',
};

// Shared fixed top navigation bar for all authenticated app pages (copied 1:1 from old_frontend/dashboard/dashboard.html).
export default function TopNav() {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { currency, setCurrency } = useCurrency();
  const navigate = useNavigate();
  const location = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(location.pathname);
  const profileContainerRef = useRef(null);

  // Sync mobile drawer closed on route changes without calling setState inside an effect.
  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname);
    if (menuOpen) {
      setMenuOpen(false);
    }
  }

  // Close the profile dropdown whenever the user clicks outside of it.
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (profileContainerRef.current && !profileContainerRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  // Collapse the mobile navigation drawer when viewport grows to desktop (xl: >= 1280px).
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface-container-lowest border-b-2 border-on-surface shadow-[0_4px_0_0_var(--shadow-color)]">
      <div className="h-20 w-full px-margin-mobile sm:px-gutter md:px-margin-desktop flex items-center justify-between gap-space-sm sm:gap-space-md">
        <div className="flex items-center gap-space-sm sm:gap-space-lg min-w-0">
          <Link className="flex items-center gap-space-sm group" to="/dashboard">
            <img
              alt="ESSARA Logo"
              className="h-8 w-auto object-contain"
              src={LOGO_URL}
            />
            <span className="hidden sm:inline font-headline-sm text-headline-sm uppercase tracking-tight text-on-surface group-hover:text-primary transition-colors">
              ESSARA
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-space-xs p-1 bg-surface-container-low border-2 border-on-surface rounded-lg">
            {NAV_TABS.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end
                className={({ isActive }) =>
                  isActive ? ACTIVE_TAB_CLASS : INACTIVE_TAB_CLASS
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
          <div className="relative">
            <select
              aria-label="Currency Selector"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="appearance-none bg-surface-container-low border-2 border-on-surface rounded-lg px-space-sm sm:px-space-md py-1.5 font-label-md text-label-md text-on-surface pr-7 sm:pr-8 shadow-[2px_2px_0px_var(--shadow-color)] focus:outline-none cursor-pointer"
            >
              {CURRENCIES.map((code) => (
                <option key={code} value={code}>
                  {CURRENCY_LABELS[code]}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-on-surface pointer-events-none text-base">
              expand_more
            </span>
          </div>

          <button
            aria-label="Toggle Dark Mode"
            className="p-2 bg-surface-container-low border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center"
            type="button"
            onClick={toggleTheme}
          >
            <span className="material-symbols-outlined text-on-surface text-xl">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <div className="relative group" ref={profileContainerRef}>
            <button
              className="flex items-center gap-space-xs p-1 bg-surface-container-low border-2 border-on-surface rounded-full shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_var(--shadow-color)] transition-all"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setProfileOpen((prev) => !prev);
              }}
            >
              <div className="relative">
                <img
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                  src={PROFILE_AVATAR_URL}
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-secondary border border-surface-container-lowest rounded-full"></span>
              </div>
              <span className="material-symbols-outlined text-on-surface pr-1 text-sm hidden sm:inline-block">
                expand_more
              </span>
            </button>

            <div
              className={`absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[6px_6px_0px_var(--shadow-color)] p-space-md transition-opacity z-50 ${
                profileOpen
                  ? 'opacity-100 pointer-events-auto'
                  : 'opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto'
              }`}
            >
              <div className="border-b-2 border-on-surface pb-space-sm mb-space-sm">
                <div className="font-title-md text-title-md text-on-surface">
                  {(user && user.name) || 'Alex Morgan'}
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {(user && user.email) || 'alex.morgan@essara.io'}
                </div>
              </div>
              <div className="flex flex-col gap-space-xs">
                <Link
                  className="px-space-sm py-1.5 font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-colors"
                  to="/dashboard"
                >
                  Account Settings
                </Link>
                <Link
                  className="px-space-sm py-1.5 font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-colors"
                  to="/dashboard"
                >
                  Billing &amp; Plans
                </Link>
                <a
                  className="mt-space-xs flex items-center justify-between px-space-sm py-2 font-label-md text-label-md text-on-error bg-tertiary-container border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_var(--shadow-color)] transition-all"
                  href="/login"
                  onClick={handleLogout}
                >
                  <span>Log out</span>
                  <span className="material-symbols-outlined text-base">logout</span>
                </a>
              </div>
            </div>
          </div>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close Mobile Navigation' : 'Open Mobile Navigation'}
            className="xl:hidden p-2 bg-surface-container-low border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_var(--shadow-color)] cursor-pointer"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined text-on-surface">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (< xl) */}
      <div
        className={`${
          menuOpen ? 'flex' : 'hidden'
        } xl:hidden fixed top-20 left-0 w-full bg-surface-container-lowest border-b-2 border-on-surface p-space-md flex-col gap-space-xs shadow-[0_6px_0_0_var(--shadow-color)] z-40`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-space-xs">
          {NAV_TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? MOBILE_ACTIVE_TAB_CLASS : MOBILE_INACTIVE_TAB_CLASS
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
