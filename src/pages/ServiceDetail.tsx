import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { useServices, useSettings } from '../hooks/usePortfolioData';
import { getServiceIcon } from '../lib/serviceIcons';
import { getServiceImage } from '../lib/assets';
import { sanitizeWhatsappNumber } from '../lib/utils';
import { ContactForm } from '../components/forms/ContactForm';

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { services, loading } = useServices();
  const { settings } = useSettings();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    setHeroImgFailed(false);
    setOpenFaqIndex(0);
  }, [slug]);

  const service = services.find((s) => s.slug === slug || s.id === slug);

  if (loading && !service) {
    return (
      <div className="min-h-screen pt-36 pb-24 flex items-center justify-center text-sm text-slate-400 bg-[#040711]">
        Loading service details...
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen pt-36 pb-24 px-4 flex flex-col items-center justify-center text-center bg-[#040711]">
        <h1 className="text-3xl font-bold text-white mb-3 font-['Outfit']">Service Not Found</h1>
        <p className="text-slate-400 text-sm max-w-md mb-8">
          The service page you requested may have been renamed or removed.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Services
        </Link>
      </div>
    );
  }

  const Icon = getServiceIcon(service.icon);
  const serviceImage = getServiceImage(service);
  const whatsappUrl = `https://wa.me/${sanitizeWhatsappNumber(settings.whatsappNumber)}?text=${encodeURIComponent(
    `Hello VP Creations, I am interested in ${service.title}.`
  )}`;

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to All Services
        </Link>

        {/* Header */}
        <div className="pb-12 border-b border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              {service.category && (
                <p className="text-xs font-medium tracking-wider uppercase text-sky-400">
                  {service.category}
                </p>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
              {service.title}
            </h1>

            {service.subtitle && (
              <p className="mt-4 text-lg text-slate-300 font-medium leading-relaxed max-w-2xl">
                {service.subtitle}
              </p>
            )}

            <p className="mt-4 text-slate-400 text-base leading-relaxed max-w-2xl">
              {service.description}
            </p>

            {service.deliveryTypes && service.deliveryTypes.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-300">
                {service.deliveryTypes.map((dt, idx) => (
                  <React.Fragment key={dt}>
                    <span>{dt}</span>
                    {idx < service.deliveryTypes!.length - 1 && (
                      <span aria-hidden="true" className="text-slate-600">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#enquire"
                className="py-3.5 px-6 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Request This Service</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden border border-slate-800/80 bg-[#080d1a]">
              {!heroImgFailed ? (
                <img
                  key={service.slug}
                  src={serviceImage}
                  alt={`${service.title} visual showcase`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 via-[#080d1a] to-sky-950/40 flex items-center justify-center">
                  <Icon className="w-16 h-16 text-sky-400/60" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/75 via-[#040711]/10 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Business Problem & How It Works */}
        {(service.businessProblem || service.howItWorks) && (
          <div className="py-12 border-b border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.businessProblem && (
              <div className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">
                  The Business Challenge
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">{service.businessProblem}</p>
              </div>
            )}
            {service.howItWorks && (
              <div className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80">
                <p className="text-xs font-medium uppercase tracking-wider text-sky-400 mb-2">
                  How We Solve It
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">{service.howItWorks}</p>
              </div>
            )}
          </div>
        )}

        {/* Sub-Services / Modules */}
        {service.subServices && service.subServices.length > 0 && (
          <section className="py-14 border-b border-slate-800/80">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] mb-8">
              Included Capabilities & Modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.subServices.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80 flex flex-col"
                >
                  <h3 className="text-base font-semibold text-white mb-2 font-['Outfit']">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  {item.features && item.features.length > 0 && (
                    <ul className="space-y-1.5 text-xs text-slate-300 border-t border-slate-800/70 pt-3 mt-auto">
                      {item.features.map((feat, fi) => (
                        <li key={fi} className="flex items-start gap-2">
                          <span className="text-sky-400" aria-hidden="true">·</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Workflow Examples */}
        {service.examples && service.examples.length > 0 && (
          <section className="py-14 border-b border-slate-800/80">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit'] mb-8">
              Real-World Workflow Examples
            </h2>
            <div className="space-y-6">
              {service.examples.map((ex, idx) => (
                <div
                  key={ex.title}
                  className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80"
                >
                  <p className="text-xs font-mono text-sky-400 mb-2">
                    Example {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-lg font-semibold text-white mb-4 font-['Outfit']">
                    {ex.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200">
                    {ex.steps.map((step, sIdx) => (
                      <React.Fragment key={`${ex.title}-${sIdx}`}>
                        <span className="px-3 py-2 rounded-lg bg-[#040711] border border-slate-800">
                          {step}
                        </span>
                        {sIdx < ex.steps.length - 1 && (
                          <span className="text-sky-400" aria-hidden="true">&rarr;</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Deliverables, Benefits & Tech */}
        <section className="py-14 border-b border-slate-800/80 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {service.features && service.features.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80">
              <h2 className="text-xl font-semibold text-white mb-4 font-['Outfit']">
                Key Deliverables
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {service.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-6">
            {service.benefits && service.benefits.length > 0 && (
              <div className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80">
                <h2 className="text-xl font-semibold text-white mb-4 font-['Outfit']">
                  Business Benefits
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {service.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.technologies && service.technologies.length > 0 && (
              <div className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80">
                <h2 className="text-base font-semibold text-white mb-3 font-['Outfit']">
                  Technologies Used
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {service.technologies.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Development Process */}
        {service.developmentProcess && service.developmentProcess.length > 0 && (
          <section className="py-14 border-b border-slate-800/80">
            <h2 className="text-2xl font-bold text-white font-['Outfit'] mb-8">
              How We Deliver This Service
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.developmentProcess.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-xl bg-[#080d1a] border border-slate-800/80"
                >
                  <span className="text-xs font-mono text-sky-400 tabular-nums">{step.step}.</span>
                  <h3 className="text-base font-semibold text-white mt-1.5 mb-1 font-['Outfit']">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        {service.faq && service.faq.length > 0 && (
          <section className="py-14 border-b border-slate-800/80">
            <h2 className="text-2xl font-bold text-white font-['Outfit'] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 max-w-3xl">
              {service.faq.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="rounded-xl bg-[#080d1a] border border-slate-800/80 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-medium text-white cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-sky-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Pre-filled Enquiry Form */}
        <section id="enquire" className="pt-14 max-w-3xl mx-auto">
          <ContactForm defaultService={service.title} />
        </section>
      </div>
    </div>
  );
};
