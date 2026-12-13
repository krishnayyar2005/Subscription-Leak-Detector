import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { scrollToSection } from '../../utils/scrollToSection.js';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB9VjBNIxNDiZkQvDeIENwyRQ8r7KVx8gFpyPBaQr9JZzwyHj2oAvGMoHg5aT173T0KWjvKGnjR6IV6xe5jjI3OU0DYyvONBmR3rkpf4tHl2JIJ1zXTBVbFx4UAwSlbiJrPlqJNljOeyzF-voI-Q1Zx3Vk4b4lZR9P7kOehH_kZLn6uOk_Sd4I8ThKTlAVyMqQbfumCZnyIe5zpMEGkQVenJAtJqW8WKxZsbnwMQ2MGlB2bZhu0Xyw';

const DESKTOP_LINKS = [
  { id: 'overview', label: 'Product' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'features', label: 'Features' },
];
const SECTION_IDS = DESKTOP_LINKS.map((item) => item.id);

// Landing page fixed header + mobile dropdown menu (copied 1:1 from old_frontend/index/index.html).
export default function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveFromClick] = useActiveSection(SECTION_IDS, { offset: 72 });

  const navRef = useRef(null);
  const linkRefs = useRef({});
  const [indicator, setIndicator] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  // Measure the active desktop link to position the sliding background pill without flashing at (0, 0).
  useLayoutEffect(() => {
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const el = linkRefs.current[activeId];
      if (!el || el.offsetWidth === 0) return;

      setIndicator({
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
        ready: true,
      });
    };

    measure();
    window.addEventListener('resize', measure);

    let observer = null;
    if (navRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(navRef.current);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [activeId]);

  // Scroll to an in-page section, update active highlight on click, and close the mobile panel if open.
  const handleSectionClick = (e, sectionId, isDesktop = false) => {
    e.preventDefault();
    if (isDesktop) {
      setActiveFromClick(sectionId);
    }
    scrollToSection(sectionId);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-surface-container-lowest border-b-2 border-on-surface shadow-[0_4px_0_0_var(--shadow-color)]">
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
            ref={navRef}
            className="relative hidden md:flex items-center gap-space-md"
            data-active-classes="bg-primary-container text-on-primary font-bold shadow-[2px_2px_0px_var(--shadow-color)] border-2 border-on-surface"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-0 bg-primary-container rounded border-2 border-on-surface shadow-[2px_2px_0px_var(--shadow-color)] ${
                indicator.ready
                  ? 'opacity-100 transition-all duration-300 ease-out motion-reduce:transition-none'
                  : 'opacity-0'
              }`}
              style={{
                left: `${indicator.left}px`,
                top: `${indicator.top}px`,
                width: `${indicator.width}px`,
                height: `${indicator.height}px`,
              }}
            />
            {DESKTOP_LINKS.map(({ id, label }) => {
              const isActive = activeId === id;
              return (
                <a
                  key={id}
                  ref={(node) => {
                    linkRefs.current[id] = node;
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative z-10 px-space-md py-1.5 font-label-lg text-label-lg transition-all rounded ${
                    isActive
                      ? 'text-on-primary font-bold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                  href={`#${id}`}
                  onClick={(e) => handleSectionClick(e, id, true)}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-space-md">
            <Link
              className="font-label-lg text-label-lg text-on-surface px-space-md py-2 hover:underline"
              to="/login"
            >
              Log in
            </Link>
            <Link
              className="font-label-lg text-label-lg text-on-primary bg-primary border-2 border-on-surface px-space-lg py-2 rounded-lg shadow-[4px_4px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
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
