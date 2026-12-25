import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Workflow, MessageCircle } from 'lucide-react';
import { ASSETS } from '../lib/assets';
import { AUTOMATION_PILLARS, AUTOMATION_WORKFLOW_DIAGRAMS } from '../data/companyContent';
import { useServices, useSettings } from '../hooks/usePortfolioData';
import { sanitizeWhatsappNumber } from '../lib/utils';
import { getServiceIcon } from '../lib/serviceIcons';
import { SectionHeader } from '../components/common/SectionHeader';

export const Automation: React.FC = () => {
  const { services } = useServices();
  const { settings } = useSettings();
  const [activeFlowId, setActiveFlowId] = useState(AUTOMATION_WORKFLOW_DIAGRAMS[0].id);

  // Pull live automation service from Firestore so admin edits reflect here immediately
  const automationService = services.find(
    (s) =>
      s.id === 'ai-business-automation' ||
      s.slug.includes('automation') ||
      s.category?.toLowerCase().includes('automation')
  );

  const subServices = automationService?.subServices || [];
  const activeFlow =
    AUTOMATION_WORKFLOW_DIAGRAMS.find((f) => f.id === activeFlowId) ||
    AUTOMATION_WORKFLOW_DIAGRAMS[0];

  const whatsappUrl = `https://wa.me/${sanitizeWhatsappNumber(settings.whatsappNumber)}?text=${encodeURIComponent(
    `Hello VP Creations, I would like to discuss AI & Business Automation for my workflows.`
  )}`;

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
              AI & Business Automation
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
              Automate Your Business. Eliminate Repetitive Work. Accelerate Growth.
            </h1>
            <p className="mt-5 text-slate-400 text-base leading-relaxed max-w-xl">
              Your business shouldn't run on repetitive tasks. We connect WhatsApp, email,
              spreadsheets, CRMs, ERPs, payment systems, and AI assistants so routine work happens
              reliably without constant manual effort.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact?service=AI+Automation"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Schedule Automation Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-800/80 bg-[#080d1a]">
              <img
                src={ASSETS.automationWorkflow}
                alt="Automated business workflow orchestration connecting customer messages, databases, and internal approvals"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/85 via-[#040711]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-200">
                <span>WhatsApp Business API</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>n8n Orchestration</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>AI Agents & Document OCR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Automation Pillars */}
      <section className="py-20 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Three Core Areas"
            title="Where Automation Delivers Immediate Relief"
            subtitle="We structure automation across customer communication, internal approvals, and cross-system data synchronization."
            align="left"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {AUTOMATION_PILLARS.map((pillar) => {
              const Icon = getServiceIcon(pillar.icon);
              return (
                <div
                  key={pillar.id}
                  className="p-7 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-sm font-mono font-semibold text-sky-400 tabular-nums">
                      {pillar.index}.
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h2 className="text-xl font-semibold text-white mb-2 font-['Outfit']">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-300 border-t border-slate-800/70 pt-5 mt-auto">
                    {pillar.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Trigger -> Process -> Action -> Result Diagram */}
      <section className="py-24 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Real-World Workflows"
            title="How Trigger → Action → Result Automation Works"
            subtitle="Explore practical workflow blueprints showing how VP Creations turns manual handoffs into dependable automated pipelines."
            align="center"
          />

          {/* Interactive Workflow Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {AUTOMATION_WORKFLOW_DIAGRAMS.map((flow) => (
              <button
                key={flow.id}
                type="button"
                onClick={() => setActiveFlowId(flow.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  activeFlowId === flow.id
                    ? 'bg-sky-400 text-slate-950 border-sky-400'
                    : 'bg-[#080d1a] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                {flow.title}
              </button>
            ))}
          </div>

          {/* Selected Workflow Diagram */}
          <div className="p-6 sm:p-10 rounded-2xl bg-[#080d1a] border border-slate-800/80">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8 mb-8 border-b border-slate-800/70">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1.5">
                  Manual Bottleneck
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">{activeFlow.problem}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-400 mb-1.5">
                  Automated Outcome
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">{activeFlow.outcome}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {activeFlow.steps.map((step, i) => (
                <div
                  key={step.title}
                  className="relative p-5 rounded-xl bg-[#040711] border border-slate-800/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="font-mono text-sky-400 tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-slate-400 font-medium">{step.stage}</span>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2 font-['Outfit']">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Every workflow is customized to your tools, approval rules, and customer consent policies.
            Automation blueprints are illustrative architectures tailored during discovery.
          </p>
        </div>
      </section>

      {/* Complete 10 Automation Capabilities (Live from Firestore) */}
      {subServices.length > 0 && (
        <section className="py-20 border-t border-slate-800/60 bg-[#060a16]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Full Automation Catalog"
              title={automationService?.title || 'AI & Business Automation Services'}
              subtitle={
                automationService?.description ||
                'Every automation capability can be implemented individually or connected into an end-to-end business workflow.'
              }
              align="left"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subServices.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                      <Workflow className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white font-['Outfit']">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {item.features && item.features.length > 0 && (
                    <ul className="mt-4 pt-4 border-t border-slate-800/70 space-y-2 text-xs text-slate-300">
                      {item.features.map((feat, fi) => (
                        <li key={fi} className="flex items-start gap-2">
                          <span className="text-sky-400 mt-0.5" aria-hidden="true">·</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="p-8 sm:p-12 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] text-balance">
              Your Business Shouldn't Run on Repetitive Tasks. Let Automation Handle Them.
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
              Tell us which manual tasks take up your team's day and we will map a practical
              automation workflow tailored to your tools.
            </p>
          </div>
          <Link
            to="/contact?service=AI+Automation"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request Automation Audit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
