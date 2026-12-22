import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b111a]/65 backdrop-blur-md border-t border-white/[0.1] text-[#9eb0c4] py-14">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          {/* Logo & Contact */}
          <div className="space-y-4">
            <a href="#" className="inline-block">
              <img
                src="./logo1.png"
                alt="E&C Controls"
                className="h-9 w-auto object-contain"
              />
            </a>
            <div className="space-y-2 text-xs font-light leading-relaxed">
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#ff9b3d] transition-colors"
              >
                {COMPANY_INFO.address}
                <ArrowUpRight className="w-3 h-3 inline ml-1 -mt-0.5 text-[#ff9b3d]" />
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
                {COMPANY_INFO.phones.map((p) => (
                  <a
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="text-[#eef3f8] hover:text-[#ff9b3d] transition-colors"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <a href="#overview" className="hover:text-[#ff9b3d] transition-colors">Overview</a>
            <a href="#expertise" className="hover:text-[#ff9b3d] transition-colors">Expertise</a>
            <a href="#projects" className="hover:text-[#ff9b3d] transition-colors">Projects</a>
            <a href="#infrastructure" className="hover:text-[#ff9b3d] transition-colors">Resources</a>
            <a href="#quality" className="hover:text-[#ff9b3d] transition-colors">Safety</a>
            <a href="#contact" className="hover:text-[#ff9b3d] transition-colors">Contact</a>
          </nav>
        </div>

        <div className="pt-8 border-t border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.16em] text-[#6d7f95]">
          © {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
