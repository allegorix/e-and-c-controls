import React from 'react';
import { COMPANY_INFO } from '../data/companyData';

export const Overview: React.FC = () => {
  return (
    <section
      id="overview"
      className="scroll-mt-16 py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-20">
        {/* Overview + Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 glass-panel p-8 sm:p-11 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-light uppercase tracking-[0.04em] leading-[1.1] text-[#eef3f8]">
              Company <span className="text-[#8fa2b8]">Overview</span>
            </h2>

            <div className="w-8 h-px bg-[#ff9b3d]/75" />

            <div className="space-y-5 text-[15px] sm:text-base text-[#b8c6d6] font-light leading-[1.85] max-w-2xl">
              {COMPANY_INFO.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 hud-frame glass-panel p-8 sm:p-11 space-y-8 flex flex-col justify-center">
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff9b3d]">
                Our Vision
              </p>
              <p className="text-lg font-light leading-[1.6] text-[#eef3f8]">
                {COMPANY_INFO.vision}
              </p>
            </div>

            <div className="w-full h-px bg-white/[0.12]" />

            <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff9b3d]">
                Our Mission
              </p>
              <ul className="space-y-3">
                {COMPANY_INFO.mission.map((m, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 text-sm sm:text-[15px] font-light text-[#c4d0dd] leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff9b3d] shrink-0 mt-2.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Key Strengths */}
        <div className="space-y-8 pt-10">
          <h3 className="text-2xl sm:text-3xl font-light uppercase tracking-[0.04em] text-[#eef3f8]">
            Key <span className="text-[#8fa2b8]">Strengths</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMPANY_INFO.keyStrengths.map((strength, idx) => (
              <div
                key={idx}
                className="glass-card p-7 space-y-5"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#ff9b3d] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-light text-[#e3ebf3] leading-relaxed">
                  {strength}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
