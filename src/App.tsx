import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FactStrip } from './components/FactStrip';
import { WhoWeAre } from './components/WhoWeAre';
import { WhatWeDo } from './components/WhatWeDo';
import { WhereWeStart } from './components/WhereWeStart';
import { FaqSection } from './components/FaqSection';
import { WaitlistForm } from './components/WaitlistForm';
import { Footer } from './components/Footer';
import type { WaitlistRole } from './data/content';

export function App() {
  const [waitlistRole, setWaitlistRole] = useState<WaitlistRole>('hiker');

  const handleApplyOrganizer = () => {
    setWaitlistRole('organizer');
    const waitlistSection = document.getElementById('waitlist');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (waitlistSection) {
      waitlistSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }

    window.setTimeout(() => {
      const emailInput = document.getElementById('waitlist-email');
      emailInput?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1B2622]">
      <Navbar />
      <main>
        <Hero />
        <FactStrip />
        <WhoWeAre />
        <WhatWeDo onApplyOrganizer={handleApplyOrganizer} />
        <WhereWeStart />
        <FaqSection />
        <WaitlistForm role={waitlistRole} onRoleChange={setWaitlistRole} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
