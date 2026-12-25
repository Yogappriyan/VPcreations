import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ASSETS } from '../lib/assets';
import {
  SOFTWARE_ECOSYSTEM_GROUPS,
  SOFTWARE_DELIVERY_PLATFORMS,
} from '../data/companyContent';
import { getServiceIcon } from '../lib/serviceIcons';
import { useServices } from '../hooks/usePortfolioData';
import { SectionHeader } from '../components/common/SectionHeader';

export const SoftwareSolutions: React.FC = () => {
  const { services } = useServices();

  const softwareService = services.find(
    (s) =>
      s.id === 'custom-software-development' ||
      s.slug.includes('software') ||
      s.category?.toLowerCase().includes('software')
  );

  const deliveryPlatforms =
    softwareService?.deliveryTypes && softwareService.deliveryTypes.length > 0
      ? softwareService.deliveryTypes
      : SOFTWARE_DELIVERY_PLATFORMS;

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
              Custom Software Solutions
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
              One Business. Multiple Operations. One Intelligent Software Ecosystem.
            </h1>
            <p className="mt-5 text-slate-400 text-base leading-relaxed max-w-xl">
              Not just ready-made software — software built around your business. If you can
              describe your process, we can help turn it into a reliable, database-driven platform
              tailored to your team.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact?service=Custom+Software"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request Custom Software</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services/custom-software-development"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>View All 15 Modules</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-800/80 bg-[#080d1a]">
              <img
                src={ASSETS.softwareErp}
                alt="Custom ERP, billing, inventory, and business management software workspace"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/85 via-[#040711]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-200">
                <span>Billing & GST</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Inventory & PO</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>ERP, CRM & HR</span>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Platforms Row */}
        <div className="mt-12 pt-8 border-t border-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400 shrink-0">
            Delivery Formats
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
            {deliveryPlatforms.map((plat, idx) => (
              <React.Fragment key={plat}>
                <span>{plat}</span>
                {idx < deliveryPlatforms.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Software Ecosystem Categories */}
      <section className="py-20 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Software Ecosystem"
            title="Modular Business Systems Built Around Your Operations"
            subtitle="Deploy a single priority module such as Billing or Inventory today, or connect multiple departments into one centralized management platform."
            align="left"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOFTWARE_ECOSYSTEM_GROUPS.map((group) => {
              const Icon = getServiceIcon(group.icon);
              return (
                <div
                  key={group.id}
                  className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col justify-between"
                >
                  <div>
                    {/* Compact CSS Interface Preview */}
                    <div className="p-3.5 rounded-xl bg-[#040711] border border-slate-800/80 mb-5">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2.5 mb-2.5 border-b border-slate-800/70">
                        <span className="font-mono text-sky-400">{group.category}</span>
                        <span>Module Preview</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {group.previewMetrics.map((m) => (
                          <div key={m.label} className="px-2.5 py-2 rounded-lg bg-slate-900/70">
                            <div className="text-[10px] text-slate-500">{m.label}</div>
                            <div className="text-xs font-semibold text-white mt-0.5">{m.value}</div>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-1.5">
                        {group.previewRows.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between text-[11px] text-slate-300"
                          >
                            <span className="truncate pr-2">{row.label}</span>
                            <span className="text-slate-500 shrink-0">{row.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h2 className="text-lg font-semibold text-white leading-snug font-['Outfit']">
                        {group.title}
                      </h2>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mb-4">
                      {group.description}
                    </p>

                    <ul className="space-y-1.5 text-xs text-slate-300 mb-5">
                      {group.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-slate-800/70 text-xs text-slate-400 space-y-1 mb-5">
                      {group.benefits.map((b) => (
                        <p key={b}>{b}</p>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/contact?service=${encodeURIComponent(group.title)}`}
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Request Custom Software</span>
                    <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Positioning Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="p-8 sm:p-12 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] text-balance">
              Not Just Ready-Made Software. Software Built Around YOUR Business.
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
              Share your current spreadsheets, billing format, or approval rules. We will scope a
              clean, secure software solution aligned to how your team works every day.
            </p>
          </div>
          <Link
            to="/contact?service=Custom+Software"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>Discuss Your Workflow</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
