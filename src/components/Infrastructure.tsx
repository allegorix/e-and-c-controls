import React from 'react';
import { INFRASTRUCTURE_ITEMS } from '../data/companyData';
import { Workflow, Box, Gauge, ShieldCheck } from 'lucide-react';

export const Infrastructure: React.FC = () => {
  const getIcon = (name: string) => {
    const cls = 'w-5 h-5 text-[#ff9b3d] stroke-[1.4]';
    switch (name) {
      case 'Workflow':
        return <Workflow className={cls} />;
      case 'Box':
        return <Box className={cls} />;
      case 'Gauge':
        return <Gauge className={cls} />;
      case 'ShieldCheck':
      default:
        return <ShieldCheck className={cls} />;
    }
  };

  return (
    <section
      id="infrastructure"
      className="scroll-mt-16 py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-light uppercase tracking-[0.04em] leading-[1.1] text-[#eef3f8]">
            Infrastructure &amp; <span className="text-[#8fa2b8]">Resources</span>
          </h2>
          <div className="w-8 h-px bg-[#ff9b3d]/75" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INFRASTRUCTURE_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className="glass-card p-8 space-y-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#7f91a6] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {getIcon(item.iconName)}
              </div>
              <h3 className="text-base font-light text-[#eef3f8] leading-relaxed">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
