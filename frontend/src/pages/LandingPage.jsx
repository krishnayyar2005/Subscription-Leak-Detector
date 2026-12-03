import LandingNavbar from '../components/landing/LandingNavbar.jsx';
import LandingFooter from '../components/landing/LandingFooter.jsx';
import LandingTopBar from '../components/landing/LandingTopBar.jsx';
import HeroSection from '../components/landing/HeroSection.jsx';

// Public landing page; Step 6A implements TopBar + HeroSection, while Features and How It Works remain temporary until Steps 6B / 6C.
export default function LandingPage() {
  return (
    <div className="landing-theme bg-surface">
      <LandingNavbar />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full overflow-hidden">
          <LandingTopBar />
          <HeroSection />
          {/* temporary, replaced in Step 6B / 6C */}
          <section
            id="features"
            className="min-h-[60vh] p-margin-desktop border-t border-outline-variant"
          >
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Features
            </h2>
          </section>
          {/* temporary, replaced in Step 6B / 6C */}
          <section
            id="how-it-works"
            className="min-h-[60vh] p-margin-desktop border-t border-outline-variant"
          >
            <h2 className="font-headline-md text-headline-md text-on-surface">
              How It Works
            </h2>
          </section>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
