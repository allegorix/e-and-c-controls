import React from 'react';
import { MAJOR_PROJECTS, OTHER_CLIENTS_AND_SECTORS, COMPANY_INFO } from '../data/companyData';

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-16 py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-5xl font-light uppercase tracking-[0.04em] leading-[1.1] text-[#eef3f8]">
              Major Projects <span className="text-[#8fa2b8]">Executed</span>
            </h2>
            <div className="w-8 h-px bg-[#ff9b3d]/75" />
          </div>

          <div className="hud-frame glass-panel px-6 py-4 md:text-right self-start md:self-auto">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#9eb0c4]">
              Total Listed Cost
            </p>
            <p className="text-3xl font-light text-[#eef3f8] tabular-nums mt-1">
              ₹{COMPANY_INFO.totalExecutedValueLakhs.toLocaleString('en-IN')}
              <span className="font-mono text-xs text-[#ff9b3d] ml-2">LAKHS</span>
            </p>
          </div>
        </div>

        {/* Frosted Glass Project Cards */}
        <div className="space-y-4">
          {MAJOR_PROJECTS.map((p, idx) => (
            <div
              key={p.id}
              className="glass-card py-8 px-6 sm:px-9 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-baseline"
            >
              <div className="md:col-span-1 font-mono text-[11px] tracking-[0.18em] text-[#ff9b3d] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div className="md:col-span-8 space-y-2">
                <h3 className="text-xl sm:text-2xl font-light text-[#eef3f8]">
                  {p.client}
                </h3>
                <p className="text-sm text-[#a8b8ca] font-light leading-relaxed max-w-2xl">
                  {p.scope}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <p className="text-2xl sm:text-3xl font-light text-[#eef3f8] tabular-nums">
                  ₹{p.costInLakhs}
                  <span className="font-mono text-[11px] text-[#ff9b3d] ml-1.5">LAKHS</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Clients & Sectors */}
        <div className="hud-frame glass-panel grid grid-cols-1 md:grid-cols-12 gap-8 py-8 px-6 sm:px-9">
          <div className="md:col-span-4">
            <h3 className="text-lg font-light uppercase tracking-[0.04em] text-[#eef3f8]">
              Other Clients &amp; Sectors
            </h3>
          </div>
          <div className="md:col-span-8 space-y-3">
            {OTHER_CLIENTS_AND_SECTORS.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 text-sm sm:text-[15px] font-light text-[#c4d0dd] leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff9b3d] shrink-0 mt-2.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
