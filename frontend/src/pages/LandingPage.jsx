import LandingNavbar from '../components/landing/LandingNavbar.jsx';
import LandingFooter from '../components/landing/LandingFooter.jsx';
import LandingTopBar from '../components/landing/LandingTopBar.jsx';
import HeroSection from '../components/landing/HeroSection.jsx';
import FeaturesSection from '../components/landing/FeaturesSection.jsx';
import ComparisonSection from '../components/landing/ComparisonSection.jsx';

// Public landing page; Step 6B adds FeaturesSection + ComparisonSection, while How It Works remains temporary until Step 6C.
export default function LandingPage() {
  return (
    <div className="landing-theme bg-surface">
      <LandingNavbar />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full overflow-hidden">
          <LandingTopBar />
          <HeroSection />
          <FeaturesSection />
          <ComparisonSection />
          {/* temporary, replaced in Step 6C */}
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
