import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useServices } from '../hooks/usePortfolioData';
import { ASSETS } from '../lib/assets';
import { ServiceCard } from '../components/cards/ServiceCard';
import { SectionHeader } from '../components/common/SectionHeader';

export const Services: React.FC = () => {
  const { services, loading } = useServices();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(services.map((s) => s.category).filter(Boolean) as string[])
    );
    return ['All', ...unique];
  }, [services]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
            Our Services
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
            From Websites to Complete Digital Business Systems
          </h1>
          <p className="mt-5 text-slate-400 text-base leading-relaxed">
            Explore our end-to-end capabilities spanning web and e-commerce platforms, AI and
            business automation, custom software, mobile applications, UX design, and cloud
            integrations.
          </p>
        </div>

        {/* Dedicated Showcase Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <Link
            to="/automation"
            className="group p-4 rounded-xl bg-[#080d1a] border border-slate-800/80 hover:border-sky-500/40 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 h-14 rounded-lg overflow-hidden border border-slate-800/80 shrink-0 bg-[#060a16]">
                <img
                  src={ASSETS.automationWorkflow}
                  alt="AI and business automation workflows"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-sky-400 font-medium mb-0.5">Featured Hub</p>
                <p className="text-base font-semibold text-white font-['Outfit'] truncate">
                  AI &amp; Business Automation Workflows
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-sky-400 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            to="/software-solutions"
            className="group p-4 rounded-xl bg-[#080d1a] border border-slate-800/80 hover:border-sky-500/40 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 h-14 rounded-lg overflow-hidden border border-slate-800/80 shrink-0 bg-[#060a16]">
                <img
                  src={ASSETS.softwareErp}
                  alt="Custom ERP, CRM, billing, and business software ecosystem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-sky-400 font-medium mb-0.5">Featured Hub</p>
                <p className="text-base font-semibold text-white font-['Outfit'] truncate">
                  ERP, CRM, Billing &amp; Software Ecosystem
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-sky-400 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Interactive Category Filter */}
        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-sky-400 text-slate-950 border-sky-400'
                    : 'bg-[#080d1a] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading && services.length === 0 ? (
          <div className="py-20 text-center text-sm text-slate-400">
            Loading services catalog...
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="py-20 text-center rounded-2xl bg-[#080d1a] border border-slate-800/80">
            <p className="text-slate-400 text-sm">No services match this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        )}

        <div className="mt-20 p-8 sm:p-12 rounded-2xl bg-[#080d1a] border border-slate-800/80 text-center">
          <SectionHeader
            badge="Need Guidance?"
            title="Not Sure Where to Start?"
            subtitle="Share your business goals and current bottlenecks. We will help prioritize the right combination of website, software, and automation."
            align="center"
            className="mb-8"
          />
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
