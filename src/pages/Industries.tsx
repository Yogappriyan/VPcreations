import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/companyContent';
import { getServiceIcon } from '../lib/serviceIcons';
import { SectionHeader } from '../components/common/SectionHeader';

export const Industries: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
            Industries We Serve
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
            Tailored Digital Solutions Across Diverse Industries
          </h1>
          <p className="mt-5 text-slate-400 text-base leading-relaxed">
            Every sector runs on its own operational rules, documents, and customer expectations.
            Here is how VP Creations combines websites, custom software, and automation for each
            industry.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => {
            const Icon = getServiceIcon(industry.icon);
            return (
              <div
                key={industry.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col justify-between hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-semibold text-white font-['Outfit']">
                      {industry.name}
                    </h2>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {industry.summary}
                  </p>

                  <div className="space-y-4 border-t border-slate-800/70 pt-5 text-xs">
                    <div>
                      <p className="font-medium text-sky-400 mb-1.5">Websites & Portals</p>
                      <ul className="space-y-1 text-slate-300">
                        {industry.website.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-slate-500" aria-hidden="true">·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-medium text-sky-400 mb-1.5">Custom Software</p>
                      <ul className="space-y-1 text-slate-300">
                        {industry.software.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-slate-500" aria-hidden="true">·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-medium text-sky-400 mb-1.5">AI & Automation</p>
                      <ul className="space-y-1 text-slate-300">
                        {industry.automation.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-slate-500" aria-hidden="true">·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <Link
                  to={`/contact?industry=${encodeURIComponent(industry.name)}`}
                  className="mt-6 pt-4 border-t border-slate-800/70 inline-flex items-center justify-between text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <span>Discuss {industry.name} Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="p-8 sm:p-12 rounded-2xl bg-[#080d1a] border border-slate-800/80 text-center">
          <SectionHeader
            badge="Custom Requirements"
            title="Don't See Your Exact Industry?"
            subtitle="If you can describe your workflow, customer touchpoints, and reporting needs, we can design a digital solution around your operations."
            align="center"
            className="mb-8"
          />
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
