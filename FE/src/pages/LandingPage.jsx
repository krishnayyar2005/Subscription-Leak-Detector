import { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import LandingNavbar from '../components/landing/LandingNavbar.jsx';
import LandingFooter from '../components/landing/LandingFooter.jsx';
import LandingTopBar from '../components/landing/LandingTopBar.jsx';
import HeroSection from '../components/landing/HeroSection.jsx';
import FeaturesSection from '../components/landing/FeaturesSection.jsx';
import ComparisonSection from '../components/landing/ComparisonSection.jsx';
import HowItWorksSection from '../components/landing/HowItWorksSection.jsx';
import CtaSection from '../components/landing/CtaSection.jsx';
import DemoModal from '../components/landing/DemoModal.jsx';

// Complete public landing page (replaces old_frontend/index/index.html).
export default function LandingPage() {
  // old_frontend/index/index.html had no <title> tag, so use the app's default title.
  useDocumentTitle('ESSARA - Subscription Leak Detector');
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="landing-theme bg-surface">
      <LandingNavbar />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full overflow-hidden">
          <LandingTopBar />
          <HeroSection onWatchDemo={() => setDemoOpen(true)} />
          <FeaturesSection />
          <ComparisonSection />
          <HowItWorksSection />
          <CtaSection />
          <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
