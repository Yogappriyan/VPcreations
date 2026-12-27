import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Github, Instagram, Mail, Phone, MessageCircle } from 'lucide-react';
import { useSettings, useServices } from '../../hooks/usePortfolioData';
import { normalizeUrl, sanitizeWhatsappNumber } from '../../lib/utils';
import { getPublicEmail } from '../../lib/firebase';

export const Footer: React.FC = () => {
  const { settings } = useSettings();
  const { services } = useServices();
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Automation', path: '/automation' },
    { name: 'Software Solutions', path: '/software-solutions' },
    { name: 'Industries', path: '/industries' },
    { name: 'Our Work', path: '/projects' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const serviceLinks =
    services.length > 0
      ? services.slice(0, 7).map((s) => ({ name: s.title, path: `/services/${s.slug}` }))
      : [
          { name: 'Website & E-Commerce Development', path: '/services/website-development' },
          { name: 'AI & Business Automation Services', path: '/services/ai-business-automation' },
          { name: 'Custom Software Development', path: '/services/custom-software-development' },
          { name: 'Mobile Application Development', path: '/services/mobile-app-development' },
          { name: 'AI & Intelligent Solutions', path: '/services/ai-intelligent-solutions' },
          { name: 'UI/UX & Digital Experience Design', path: '/services/ui-ux-digital-experience-design' },
          { name: 'Cloud, API & Technology Integration', path: '/services/cloud-api-integration' },
        ];

  const brandName = settings.name || 'VP CREATIONS';
  const publicEmail = getPublicEmail(settings.email);
  const linkedinHref = normalizeUrl(settings.linkedinUrl);
  const githubHref = normalizeUrl(settings.githubUrl);
  const instagramHref = normalizeUrl(settings.instagramUrl);

  const whatsappUrl = `https://wa.me/${sanitizeWhatsappNumber(settings.whatsappNumber)}?text=${encodeURIComponent(
    `Hello ${brandName}, I would like to discuss a digital solution for my business.`
  )}`;

  return (
    <footer className="bg-[#03050c] border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/vpfinallogo.jpg"
                alt={brandName}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-lg object-cover border border-slate-700/80"
              />
              <span className="font-bold text-lg tracking-tight text-white font-['Outfit']">
                {brandName}
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Digital transformation, AI automation, custom software, and web application solutions
              engineered to help startups, growing businesses, and enterprises operate and scale.
            </p>

            <div className="pt-2 flex flex-wrap gap-2.5">
              {linkedinHref && (
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 flex items-center justify-center transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {instagramHref && (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${publicEmail}`}
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-500/40 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column (live from Firestore) */}
          <div className="lg:col-span-3">
            <h4 className="text-white text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white text-sm font-semibold mb-4">Contact</h4>

            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-2.5 text-slate-300 hover:text-white text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="tabular-nums">{settings.phone}</span>
            </a>

            <a
              href={`mailto:${publicEmail}`}
              className="flex items-center gap-2.5 text-slate-300 hover:text-white text-sm transition-colors"
            >
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="truncate">{publicEmail}</span>
            </a>

            <div className="pt-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 hover:bg-emerald-900/60 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{settings.footerText || `© ${currentYear} ${brandName}. All rights reserved.`}</p>
          <div className="flex items-center gap-4">
            <Link to="/services" className="hover:text-slate-300 transition-colors">
              All Services
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">
              Start a Project
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/admin/login" className="hover:text-sky-400 transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
