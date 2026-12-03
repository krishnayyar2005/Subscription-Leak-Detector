import { useState } from 'react';
import { Link } from 'react-router-dom';
import { scrollToSection } from '../../utils/scrollToSection.js';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB9VjBNIxNDiZkQvDeIENwyRQ8r7KVx8gFpyPBaQr9JZzwyHj2oAvGMoHg5aT173T0KWjvKGnjR6IV6xe5jjI3OU0DYyvONBmR3rkpf4tHl2JIJ1zXTBVbFx4UAwSlbiJrPlqJNljOeyzF-voI-Q1Zx3Vk4b4lZR9P7kOehH_kZLn6uOk_Sd4I8ThKTlAVyMqQbfumCZnyIe5zpMEGkQVenJAtJqW8WKxZsbnwMQ2MGlB2bZhu0Xyw';

// Landing page fixed header + mobile dropdown menu (copied 1:1 from old_frontend/index/index.html).
export default function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll to an in-page section and close the mobile panel if it is open.
  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    scrollToSection(sectionId);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-surface-container-lowest border-b-2 border-on-surface shadow-[0_4px_0_0_#1a1a28]">
        <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-space-md">
          <Link className="flex items-center gap-space-sm group" to="/">
            <img
              alt="ESSARA Logo"
              className="h-8 w-auto object-contain"
              src={LOGO_URL}
            />
            <span className="font-headline-sm text-headline-sm uppercase tracking-tight text-on-surface group-hover:text-primary transition-colors">
              ESSARA
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-space-md"
            data-active-classes="bg-primary-container text-on-primary font-bold shadow-[2px_2px_0px_#1a1a28] border-2 border-on-surface"
          >
            <a
              aria-current="page"
              className="px-space-md py-1.5 transition-all rounded bg-primary-container text-on-primary font-bold shadow-[2px_2px_0px_#1a1a28] border-2 border-on-surface"
              href="#overview"
              onClick={(e) => handleSectionClick(e, 'overview')}
            >
              Product
            </a>
            <a
              className="px-space-md py-1.5 font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all rounded"
              href="#how-it-works"
              onClick={(e) => handleSectionClick(e, 'how-it-works')}
            >
              How It Works
            </a>
            <a
              className="px-space-md py-1.5 font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all rounded"
              href="#features"
              onClick={(e) => handleSectionClick(e, 'features')}
            >
              Features
            </a>
          </nav>

          <div className="flex items-center gap-space-md">
            <Link
              className="font-label-lg text-label-lg text-on-surface px-space-md py-2 hover:underline"
              to="/login"
            >
              Log in
            </Link>
            <Link
              className="font-label-lg text-label-lg text-on-primary bg-primary border-2 border-on-surface px-space-lg py-2 rounded-lg shadow-[4px_4px_0px_#1a1a28] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#1a1a28] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              to="/login#signup"
            >
              Get Started
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 flex items-center justify-center border-2 border-on-surface rounded bg-surface-container-lowest"
            id="mobile-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </header>

      <div
        className={`fixed top-20 left-0 w-full bg-surface border-b-2 border-on-surface z-40 ${
          menuOpen ? 'block' : 'hidden'
        }`}
        id="mobile-menu"
      >
        <div className="flex flex-col p-4 gap-2 font-label-md text-label-md uppercase font-bold text-on-surface">
          <a
            href="#overview"
            className="py-2 border-b border-outline-variant"
            onClick={(e) => handleSectionClick(e, 'overview')}
          >
            Overview
          </a>
          <a
            href="#features"
            className="py-2 border-b border-outline-variant"
            onClick={(e) => handleSectionClick(e, 'features')}
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="py-2 border-b border-outline-variant"
            onClick={(e) => handleSectionClick(e, 'how-it-works')}
          >
            How It Works
          </a>
          <Link
            to="/login"
            className="py-2 border-b border-outline-variant"
            onClick={() => setMenuOpen(false)}
          >
            Log In
          </Link>
          <Link
            to="/login#signup"
            className="py-2 text-primary"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      </div>
    </>
  );
}
