import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MessageCircle, CalendarClock } from 'lucide-react';
import { useSettings } from '../hooks/usePortfolioData';
import { getPublicEmail } from '../lib/firebase';
import { sanitizeWhatsappNumber } from '../lib/utils';
import { ContactForm } from '../components/forms/ContactForm';

export const Contact: React.FC = () => {
  const { settings } = useSettings();
  const [searchParams] = useSearchParams();

  const defaultService = searchParams.get('service') || undefined;
  const defaultIndustry = searchParams.get('industry') || undefined;
  const publicEmail = getPublicEmail(settings.email);

  const whatsappUrl = `https://wa.me/${sanitizeWhatsappNumber(settings.whatsappNumber)}?text=${encodeURIComponent(
    'Hello VP Creations, I would like to schedule a consultation about a project.'
  )}`;

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
            Contact Us
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] text-balance font-['Outfit']">
            Let's Plan the Right Digital Solution for Your Business
          </h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Tell us about your website, e-commerce store, AI automation workflow, billing software,
            ERP/CRM, or mobile application goals. We respond directly via your preferred channel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 rounded-2xl bg-[#080d1a] border border-emerald-500/30 hover:border-emerald-400/60 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-emerald-400 mb-0.5">WhatsApp Direct</p>
                  <p className="text-base font-semibold text-white font-['Outfit']">
                    Chat With Our Team
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Fastest way to share requirements, screenshots, or voice notes.
                  </p>
                </div>
              </div>
            </a>

            <a
              href={`mailto:${publicEmail}`}
              className="block p-5 rounded-2xl bg-[#080d1a] border border-slate-800/80 hover:border-sky-500/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-sky-400 mb-0.5">Email</p>
                  <p className="text-base font-semibold text-white truncate">{publicEmail}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Send briefs, RFP documents, or workflow spreadsheets.
                  </p>
                </div>
              </div>
            </a>

            <a
              href={`tel:${settings.phone}`}
              className="block p-5 rounded-2xl bg-[#080d1a] border border-slate-800/80 hover:border-sky-500/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-sky-400 mb-0.5">Phone</p>
                  <p className="text-base font-semibold text-white tabular-nums">{settings.phone}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Direct call for scoping and project discussions.
                  </p>
                </div>
              </div>
            </a>

            <div className="p-5 rounded-2xl bg-[#080d1a] border border-slate-800/80">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                  <CalendarClock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-sky-400 mb-0.5">Consultation</p>
                  <p className="text-base font-semibold text-white font-['Outfit']">
                    Request a Discovery Call
                  </p>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Submit the project form and choose Phone Call or Video Consultation as your
                    preferred contact method.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm defaultService={defaultService} defaultIndustry={defaultIndustry} />
          </div>
        </div>
      </div>
    </div>
  );
};
