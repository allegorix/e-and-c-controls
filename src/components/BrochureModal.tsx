import React, { useEffect, useState } from 'react';
import {
  COMPANY_INFO,
  EXPERTISE_LIST,
  MAJOR_PROJECTS,
  OTHER_CLIENTS_AND_SECTORS,
  INFRASTRUCTURE_ITEMS,
  QUALITY_SAFETY_RULES,
} from '../data/companyData';
import { X, Copy, Check, Printer } from 'lucide-react';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const fullTextProfile = `
==================================================
ELECTRICAL CONTRACTOR COMPANY PROFILE
${COMPANY_INFO.name}
==================================================

1. COMPANY OVERVIEW
-------------------
${COMPANY_INFO.overview.join('\n\n')}

2. OUR EXPERTISE
----------------
We undertake comprehensive electrical works including:
${EXPERTISE_LIST.map((e) => `• ${e.title}`).join('\n')}

3. KEY STRENGTHS
----------------
${COMPANY_INFO.keyStrengths.map((s) => `• ${s}`).join('\n')}

4. INFRASTRUCTURE & RESOURCES
-----------------------------
We are equipped with modern tools, testing equipment, and machinery required for executing electrical works efficiently, including:
${INFRASTRUCTURE_ITEMS.map((i) => `• ${i.name}`).join('\n')}

5. MAJOR PROJECTS EXECUTED
--------------------------
${MAJOR_PROJECTS.map((p) => `• ${p.client} — ${p.scope} Total Cost: ${p.costInLakhs} Lakhs`).join('\n')}
${OTHER_CLIENTS_AND_SECTORS.map((s) => `• ${s}`).join('\n')}

6. QUALITY & SAFETY
-------------------
We strictly follow:
${QUALITY_SAFETY_RULES.map((q) => `• ${q}`).join('\n')}

7. OUR VISION
-------------
${COMPANY_INFO.vision}

8. OUR MISSION
--------------
${COMPANY_INFO.mission.map((m) => `• ${m}`).join('\n')}

CONTACT
-------
${COMPANY_INFO.name}
Address: ${COMPANY_INFO.address}
Phone: ${COMPANY_INFO.phones.map((p) => p.display).join(' / ')}
Google Maps: ${COMPANY_INFO.googleMapsUrl}
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullTextProfile);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070b11]/75 backdrop-blur-md"
    >
      <div className="hud-frame glass-panel w-full max-w-4xl p-6 sm:p-10 space-y-8 relative max-h-[90vh] overflow-y-auto print:max-w-none print:p-0 print:border-none print:bg-white print:text-black">
        {/* Modal Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] pb-5 print:hidden">
          <div>
            <p className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em]">
              Company Profile
            </p>
            <h3 id="brochure-modal-title" className="text-2xl font-light uppercase tracking-[0.04em] text-[#eef3f8] mt-1">
              {COMPANY_INFO.name}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 border border-white/[0.16] font-mono text-[10px] uppercase tracking-[0.18em] text-[#b4c2d1] hover:text-[#eef3f8] hover:border-white/35 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#ff9b3d]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 border border-[#ff9b3d]/55 bg-[#ff9b3d]/10 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff9b3d] hover:bg-[#ff9b3d]/20 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              id="close-brochure"
              aria-label="Close"
              className="p-2 text-[#8c9cb0] hover:text-[#eef3f8] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="space-y-8 text-xs sm:text-sm font-light text-[#c4d0dd] print:text-black print:space-y-6">
          <div className="p-6 glass-card text-center space-y-3 print:bg-gray-100 print:border-gray-300">
            <div className="inline-flex items-center justify-center px-4 py-2 print:bg-[#0e151f]">
              <img
                src="./logo1.png"
                alt="E&C Controls"
                className="h-11 w-auto object-contain mx-auto"
              />
            </div>
            <p className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-gray-800">
              {COMPANY_INFO.documentTitle}
            </p>
            <p className="text-xs text-[#8c9cb0] print:text-gray-800">
              {COMPANY_INFO.addressShort} &nbsp;|&nbsp; {COMPANY_INFO.phones.map((p) => p.display).join(' / ')}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              01 / Company Overview
            </h2>
            {COMPANY_INFO.overview.map((p, idx) => (
              <p key={idx} className="leading-relaxed print:text-gray-800">{p}</p>
            ))}
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              02 / Our Expertise
            </h2>
            <p className="print:text-gray-800">We undertake comprehensive electrical works including:</p>
            <ul className="list-disc pl-5 space-y-1 print:text-gray-800">
              {EXPERTISE_LIST.map((e) => (
                <li key={e.id}>{e.title}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              03 / Key Strengths
            </h2>
            <ul className="list-disc pl-5 space-y-1 print:text-gray-800">
              {COMPANY_INFO.keyStrengths.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              04 / Infrastructure &amp; Resources
            </h2>
            <p className="print:text-gray-800">
              We are equipped with modern tools, testing equipment, and machinery required for executing electrical works efficiently, including:
            </p>
            <ul className="list-disc pl-5 space-y-1 print:text-gray-800">
              {INFRASTRUCTURE_ITEMS.map((i) => (
                <li key={i.id}>{i.name}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              05 / Major Projects Executed
            </h2>
            <div className="divide-y divide-white/[0.1] border border-white/[0.1] print:divide-gray-200 print:border-gray-200">
              {MAJOR_PROJECTS.map((p, idx) => (
                <div key={p.id} className="p-4 bg-[#0e151f] print:bg-white">
                  <p className="font-normal text-[#eef3f8] print:text-black">
                    {idx + 1}. {p.client} — ₹{p.costInLakhs} Lakhs
                  </p>
                  <p className="text-xs text-[#8c9cb0] mt-1 print:text-gray-700">{p.scope}</p>
                </div>
              ))}
            </div>
            <ul className="list-disc pl-5 space-y-1 print:text-gray-800 pt-1">
              {OTHER_CLIENTS_AND_SECTORS.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              06 / Quality &amp; Safety
            </h2>
            <p className="print:text-gray-800">We strictly follow:</p>
            <ul className="list-disc pl-5 space-y-1 print:text-gray-800">
              {QUALITY_SAFETY_RULES.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              07 / Our Vision
            </h2>
            <p className="leading-relaxed print:text-gray-800">{COMPANY_INFO.vision}</p>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[10px] text-[#ff9b3d] uppercase tracking-[0.22em] print:text-black">
              08 / Our Mission
            </h2>
            <ul className="list-disc pl-5 space-y-1 print:text-gray-800">
              {COMPANY_INFO.mission.map((m, idx) => (
                <li key={idx}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
