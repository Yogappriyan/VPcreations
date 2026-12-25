import React from 'react';
import { SectionHeader } from './SectionHeader';
import { HOW_WE_WORK_STEPS } from '../../data/companyContent';
import { getServiceIcon } from '../../lib/serviceIcons';

interface ProcessSectionProps {
  badge?: string;
  title?: string;
  subtitle?: string;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  badge = 'How We Work',
  title = 'A Clear Six-Step Transformation Process',
  subtitle = 'From understanding your manual workflow to deploying and supporting live software, every engagement follows a structured, transparent path.',
}) => {
  return (
    <section className="py-24 relative bg-[#040711] border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader badge={badge} title={title} subtitle={subtitle} align="center" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOW_WE_WORK_STEPS.map((item) => {
            const IconComponent = getServiceIcon(item.icon);
            return (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col justify-between transition-colors hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-sm font-mono font-semibold text-sky-400 tabular-nums">
                      {item.step}.
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-['Outfit']">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
