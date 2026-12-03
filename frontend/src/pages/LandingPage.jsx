import LandingNavbar from '../components/landing/LandingNavbar.jsx';
import LandingFooter from '../components/landing/LandingFooter.jsx';

// Public landing page shell; temporary placeholder sections will be replaced by the full landing body in Step 6.
export default function LandingPage() {
  return (
    <>
      <LandingNavbar />
      <main className="w-full pt-20 bg-surface">
        {/* Temporary sections for testing LandingNavbar/LandingFooter smooth scrolling; replaced in Step 6. */}
        <section id="overview" className="min-h-[60vh] p-margin-desktop border-b border-outline-variant">
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Overview</h1>
          <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
            Landing page content comes in Step 6.
          </p>
        </section>
        <section id="how-it-works" className="min-h-[60vh] p-margin-desktop border-b border-outline-variant">
          <h2 className="font-headline-md text-headline-md text-on-surface">How It Works</h2>
        </section>
        <section id="features" className="min-h-[60vh] p-margin-desktop">
          <h2 className="font-headline-md text-headline-md text-on-surface">Features</h2>
        </section>
      </main>
      <LandingFooter />
    </>
  );
}
