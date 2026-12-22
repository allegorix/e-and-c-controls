import React from 'react';
import { QUALITY_SAFETY_RULES } from '../data/companyData';

export const QualitySafety: React.FC = () => {
  return (
    <section
      id="quality"
      className="scroll-mt-16 py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-light uppercase tracking-[0.04em] leading-[1.1] text-[#eef3f8]">
            Quality &amp; <span className="text-[#8fa2b8]">Safety</span>
          </h2>
          <div className="w-8 h-px bg-[#ff9b3d]/75" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {QUALITY_SAFETY_RULES.map((rule, idx) => (
            <div
              key={idx}
              className="glass-card border-t-2 border-t-[#ff9b3d]/70 p-8 sm:p-9 space-y-5"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff9b3d] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-xl font-light text-[#eef3f8] leading-[1.4]">
                {rule}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
