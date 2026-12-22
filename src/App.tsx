import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Overview } from './components/Overview';
import { Expertise } from './components/Expertise';
import { Projects } from './components/Projects';
import { Infrastructure } from './components/Infrastructure';
import { QualitySafety } from './components/QualitySafety';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BrochureModal } from './components/BrochureModal';

export default function App() {
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0e151f] text-[#eef3f8] font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#ff9b3d] focus:text-[#0e151f] focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Skip to content
      </a>

      <Navbar onOpenBrochure={() => setIsBrochureOpen(true)} />

      <main id="main-content">
        <Hero onOpenBrochure={() => setIsBrochureOpen(true)} />

        {/* Static ambient twilight-blue & warm amber backdrop beneath frosted glass sections */}
        <div className="relative overflow-hidden bg-[#0e151f]">
          <div
            className="absolute inset-0 pointer-events-none select-none"
            aria-hidden="true"
            style={{
              background: [
                'radial-gradient(ellipse 52% 24% at 86% 6%, rgba(255, 155, 61, 0.14) 0%, rgba(255, 155, 61, 0) 70%)',
                'radial-gradient(ellipse 50% 22% at 10% 16%, rgba(74, 114, 158, 0.22) 0%, rgba(74, 114, 158, 0) 70%)',
                'radial-gradient(ellipse 54% 22% at 82% 32%, rgba(62, 102, 146, 0.20) 0%, rgba(62, 102, 146, 0) 70%)',
                'radial-gradient(ellipse 48% 20% at 16% 52%, rgba(255, 155, 61, 0.11) 0%, rgba(255, 155, 61, 0) 70%)',
                'radial-gradient(ellipse 56% 22% at 84% 68%, rgba(68, 108, 152, 0.20) 0%, rgba(68, 108, 152, 0) 70%)',
                'radial-gradient(ellipse 50% 20% at 22% 86%, rgba(255, 155, 61, 0.12) 0%, rgba(255, 155, 61, 0) 70%)',
                'radial-gradient(ellipse 52% 20% at 82% 94%, rgba(74, 114, 158, 0.20) 0%, rgba(74, 114, 158, 0) 70%)',
                'linear-gradient(180deg, #0e151f 0%, #101926 50%, #0b111a 100%)',
              ].join(', '),
            }}
          />

          <div className="relative z-10">
            <Overview />
            <Expertise />
            <Projects />
            <Infrastructure />
            <QualitySafety />
            <ContactSection />
            <Footer />
          </div>
        </div>
      </main>

      <BrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
    </div>
  );
}
