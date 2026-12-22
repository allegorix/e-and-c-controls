import React from 'react';
import { EXPERTISE_LIST } from '../data/companyData';
import {
  Zap,
  Cpu,
  Box,
  Grid,
  Workflow,
  Factory,
  Building2,
  Power,
  ShieldAlert,
  Layers,
  Wrench,
} from 'lucide-react';

export const Expertise: React.FC = () => {
  const getIcon = (name: string) => {
    const cls = 'w-4 h-4 text-[#ff9b3d] stroke-[1.5]';
    switch (name) {
      case 'Zap':
        return <Zap className={cls} />;
      case 'Cpu':
        return <Cpu className={cls} />;
      case 'Box':
        return <Box className={cls} />;
      case 'Grid':
        return <Grid className={cls} />;
      case 'Workflow':
        return <Workflow className={cls} />;
      case 'Factory':
        return <Factory className={cls} />;
      case 'Building2':
        return <Building2 className={cls} />;
      case 'Power':
        return <Power className={cls} />;
      case 'ShieldAlert':
        return <ShieldAlert className={cls} />;
      case 'Layers':
        return <Layers className={cls} />;
      case 'Wrench':
      default:
        return <Wrench className={cls} />;
    }
  };

  return (
    <section
      id="expertise"
      className="scroll-mt-16 py-24 lg:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-light uppercase tracking-[0.04em] leading-[1.1] text-[#eef3f8]">
            Our <span className="text-[#8fa2b8]">Expertise</span>
          </h2>
          <div className="w-8 h-px bg-[#ff9b3d]/75" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXPERTISE_LIST.map((item, idx) => (
            <div
              key={item.id}
              className="glass-card p-7 sm:p-8 flex items-start gap-5"
            >
              <div className="w-9 h-9 border border-white/[0.16] bg-white/[0.03] flex items-center justify-center shrink-0 mt-0.5">
                {getIcon(item.iconName)}
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#7f91a6] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[17px] font-light text-[#eef3f8] leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
