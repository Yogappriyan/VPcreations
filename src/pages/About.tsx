import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ASSETS } from '../lib/assets';
import { useProjects, useServices, useSettings } from '../hooks/usePortfolioData';
import { WHY_CHOOSE_VP } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';

export const About: React.FC = () => {
  const { projects } = useProjects();
  const { services } = useServices();
  const { settings } = useSettings();

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
              About VP Creations
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
              Technology Should Simplify Business, Not Complicate It.
            </h1>
            <p className="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              At VP Creations, we believe technology should simplify business, not complicate it. We
              partner with startups, small businesses, growing companies, and enterprises to design,
              build, automate, and maintain complete digital ecosystems.
            </p>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl">
              From responsive websites and online stores to AI-powered workflows, WhatsApp
              automation, GST billing software, ERP, CRM, and mobile applications — every solution
              is engineered around real operational needs rather than generic templates.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-medium text-sm transition-colors"
              >
                <span>View Our Work</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-800/80 bg-[#080d1a]">
              <img
                src={ASSETS.aiCore}
                alt="VP Creations software architecture and digital intelligence focus"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/90 via-[#040711]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-white tabular-nums font-['Outfit']">
                    {projects.length}
                  </p>
                  <p className="text-xs text-slate-300">Live published projects</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white tabular-nums font-['Outfit']">
                    {services.length > 0 ? services.length : 7}
                  </p>
                  <p className="text-xs text-slate-300">Core service divisions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="py-20 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
              Our Positioning
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] leading-snug text-balance">
              We Don't Just Build Websites. We Build Complete Business Systems.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Many businesses end up juggling an agency for their website, spreadsheets for daily
              billing, separate chats for customer follow-ups, and disconnected apps for inventory.
              VP Creations brings those pieces together into one coherent technical foundation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
              {[
                'Custom websites & e-commerce storefronts',
                'WhatsApp & AI workflow automation',
                'Billing, PO, inventory & ERP software',
                'CRM, HR & customer self-service portals',
                'Mobile apps & Progressive Web Apps',
                'API, payment & cloud database integration',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership / Founder Note */}
      <section className="py-20 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-800/80 aspect-[4/3] bg-[#080d1a]">
                <img
                  src={ASSETS.mobileApps}
                  alt="Web, mobile, and connected business platform engineering"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-sky-400">
                Founder & Technical Lead
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
                {settings.personName || 'Vishwam Kumar'}
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Leading architecture and engineering at VP Creations across full-stack web
                applications, e-commerce commerce flows, cloud databases, payment gateways, and
                practical AI/n8n business automation.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-sm">
                <Link
                  to="/experience"
                  className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                >
                  View Experience Timeline &rarr;
                </Link>
                <Link
                  to="/skills"
                  className="text-slate-300 hover:text-white font-medium transition-colors"
                >
                  View Technical Stack &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-20 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="How We Operate"
            title="Principles Behind Every Engagement"
            align="left"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_VP.map((item) => (
              <div
                key={item.index}
                className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80"
              >
                <span className="text-xs font-mono text-sky-400 tabular-nums block mb-2">
                  {item.index}.
                </span>
                <h3 className="text-lg font-semibold text-white mb-2 font-['Outfit']">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
