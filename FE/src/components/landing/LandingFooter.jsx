import { Link } from 'react-router-dom';
import { scrollToSection } from '../../utils/scrollToSection.js';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB9VjBNIxNDiZkQvDeIENwyRQ8r7KVx8gFpyPBaQr9JZzwyHj2oAvGMoHg5aT173T0KWjvKGnjR6IV6xe5jjI3OU0DYyvONBmR3rkpf4tHl2JIJ1zXTBVbFx4UAwSlbiJrPlqJNljOeyzF-voI-Q1Zx3Vk4b4lZR9P7kOehH_kZLn6uOk_Sd4I8ThKTlAVyMqQbfumCZnyIe5zpMEGkQVenJAtJqW8WKxZsbnwMQ2MGlB2bZhu0Xyw';

// Landing page footer (copied 1:1 from old_frontend/index/index.html).
export default function LandingFooter() {
  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <footer className="w-full bg-surface-container-low border-t-2 border-on-surface py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b-2 border-outline-variant">
          <div className="space-y-4">
            <div className="flex items-center gap-space-sm">
              <img
                alt="ESSARA Logo"
                className="h-8 w-auto object-contain"
                src={LOGO_URL}
              />
              <span className="font-headline-sm text-headline-sm uppercase tracking-tight text-on-surface">
                ESSARA
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
              The tactile, audit-grade subscription overlap detector. Plug subtle micro-billing leaks and regain total cashflow control.
            </p>
          </div>

          <div className="space-y-3">
            <div className="font-title-md text-title-md text-on-surface uppercase font-bold">
              Platform
            </div>
            <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li>
                <a
                  className="hover:text-on-surface hover:underline"
                  href="#overview"
                  onClick={(e) => handleSectionClick(e, 'overview')}
                >
                  Product Overview
                </a>
              </li>
              <li>
                <a className="hover:text-on-surface hover:underline" href="#">
                  Pricing &amp; Plans
                </a>
              </li>
              <li>
                <a
                  className="hover:text-on-surface hover:underline"
                  href="#features"
                  onClick={(e) => handleSectionClick(e, 'features')}
                >
                  Features Matrix
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-title-md text-title-md text-on-surface uppercase font-bold">
              Account &amp; Trust
            </div>
            <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li>
                <Link className="hover:text-on-surface hover:underline" to="/login">
                  Log in
                </Link>
              </li>
              <li>
                <Link className="hover:text-on-surface hover:underline" to="/login#signup">
                  Sign up
                </Link>
              </li>
              <li>
                <a className="hover:text-on-surface hover:underline" href="#">
                  Security Assurance
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-title-md text-title-md text-on-surface uppercase font-bold">
              Company
            </div>
            <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li>
                <Link className="hover:text-on-surface hover:underline" to="/login#admin">
                  Admin Login
                </Link>
              </li>
              <li>
                <a className="hover:text-on-surface hover:underline" href="#">
                  About ESSARA
                </a>
              </li>
              <li>
                <a className="hover:text-on-surface hover:underline" href="#">
                  Privacy &amp; Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-on-surface-variant">
          <div>© 2025 ESSARA Technologies Inc. All rights reserved.</div>
          <div className="flex items-center gap-space-md">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-lowest border-2 border-on-surface rounded-full shadow-[2px_2px_0px_var(--shadow-color)] font-label-sm text-label-sm text-on-surface">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              Leak Engine v2.4 Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
