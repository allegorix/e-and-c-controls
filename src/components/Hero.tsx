import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface HeroProps {
  onOpenBrochure: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBrochure }) => {
  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-[#0e151f] overflow-hidden">
      {/* Full-bleed optimized substation hero image */}
      <img
        src="./hero-substation.jpg"
        alt="EHT substation power transformer installation by engineers and crane"
        width={1920}
        height={1080}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />

      {/* Contrast scrims tuned for bright daytime sky while keeping the transformer & switchyard crisp */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(11,18,28,0.88) 0%, rgba(11,18,28,0.72) 34%, rgba(11,18,28,0.28) 54%, rgba(11,18,28,0.08) 76%, rgba(11,18,28,0.18) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-28 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(11,18,28,0.78) 0%, rgba(11,18,28,0.32) 55%, rgba(11,18,28,0) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{
          background:
            'linear-gradient(0deg, #0e151f 0%, rgba(14,21,31,0.72) 45%, rgba(14,21,31,0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Main Left-Aligned Hero Content */}
      <div className="relative z-10 flex-1 flex items-center pt-28 pb-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <div className="max-w-xl space-y-7">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#d6e0ea] drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              Electrical Contracting Firm
            </p>

            <h1 className="text-[2.9rem] sm:text-[4.25rem] lg:text-[5rem] font-light uppercase tracking-[0.06em] leading-[1.03] text-[#eef3f8] drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
              <span className="block">Power</span>
              <span className="block">Critical</span>
              <span className="block text-[#c5d3e2] font-light">Systems</span>
            </h1>

            <div className="w-8 h-px bg-white/50" />

            <p className="font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.14em] leading-[1.85] text-[#e0e8f0] max-w-md drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
              {COMPANY_INFO.overview[1]}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                id="btn-hero-projects"
                className="hud-frame inline-flex items-center justify-between gap-6 px-7 py-3.5 border border-white/40 bg-[#0e151f]/45 backdrop-blur-[2px] hover:border-[#ff9b3d] hover:bg-[#ff9b3d]/15 font-mono text-[11px] uppercase tracking-[0.22em] text-[#eef3f8] transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#ff9b3d]" />
              </a>

              <button
                onClick={onOpenBrochure}
                id="btn-hero-profile"
                className="group inline-flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#e0e8f0] hover:text-white transition-colors cursor-pointer drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]"
              >
                <span className="w-9 h-9 rounded-full border border-white/45 bg-[#0e151f]/30 group-hover:border-[#ff9b3d] flex items-center justify-center transition-colors">
                  <FileText className="w-3.5 h-3.5 text-[#ff9b3d]" />
                </span>
                <span>Company Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Explore Link */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 w-full pb-8 pt-6 border-t border-white/[0.12] flex justify-end">
        <a
          href="#overview"
          id="scroll-to-overview"
          className="inline-flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d6e0ea] hover:text-[#ff9b3d] transition-colors"
        >
          <span>Scroll</span>
          <span className="w-10 h-px bg-white/40" />
          <ArrowRight className="w-3.5 h-3.5 text-[#ff9b3d]" />
        </a>
      </div>
    </section>
  );
};
