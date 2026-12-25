import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Code2, Mail, MessageCircle, Phone, Zap } from 'lucide-react';
import { ASSETS } from '../lib/assets';
import { useProjects, useServices, useSettings } from '../hooks/usePortfolioData';
import { getPublicEmail } from '../lib/firebase';
import { sanitizeWhatsappNumber } from '../lib/utils';
import {
  AUTOMATION_WORKFLOW_DIAGRAMS,
  INDUSTRIES,
  WHY_CHOOSE_VP,
  SOFTWARE_DELIVERY_PLATFORMS,
} from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';
import { ServiceCard } from '../components/cards/ServiceCard';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProcessSection } from '../components/common/ProcessSection';
import { ContactForm } from '../components/forms/ContactForm';

export const Home: React.FC = () => {
  const { projects } = useProjects();
  const { services } = useServices();
  const { settings } = useSettings();

  const publicEmail = getPublicEmail(settings.email);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 6);
  const displayServices = services.slice(0, 7);

  const whatsappUrl = `https://wa.me/${sanitizeWhatsappNumber(settings.whatsappNumber)}?text=${encodeURIComponent(
    'Hello VP Creations, I would like to discuss a digital solution for my business.'
  )}`;

  const sampleFlow = AUTOMATION_WORKFLOW_DIAGRAMS[0];

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100">
      {/* 1. HERO SECTION (Restored Original Centered Visual) */}
      <section className="relative pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-subtle-grid opacity-30 pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Top Brand Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/35 border border-cyan-500/35 text-cyan-400 text-[11px] font-mono tracking-[0.16em] uppercase mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
            <span>VP Creations • We Build Your Ideas</span>
          </div>

          {/* Intro & Role */}
          <p className="text-xl sm:text-2xl font-bold tracking-[0.1em] uppercase text-white font-['Outfit']">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Vishwa
            </span>
          </p>
          <p className="text-xs font-mono tracking-[0.2em] uppercase text-cyan-400 mt-1.5 mb-6">
            A Full Stack Developer
          </p>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold uppercase tracking-tight text-white leading-[1.04] font-['Outfit']">
            I Turn Ideas Into
            <br />
            Digital Experiences.
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 text-sm sm:text-base md:text-lg text-slate-300/90 leading-relaxed max-w-2xl mx-auto">
            I build modern websites, web applications and digital solutions that help businesses
            grow. Clean design, powerful functionality and real-world impact — that's what I
            create.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-cyan-500/20 whitespace-nowrap shrink-0"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-transparent hover:bg-cyan-500/10 border border-cyan-500/45 text-cyan-400 font-semibold text-xs tracking-wider uppercase transition-colors whitespace-nowrap shrink-0"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Availability Line */}
          <div className="mt-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400/70" aria-hidden="true" />
              <span>Available for new projects • Direct WhatsApp consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Framed Hero Workspace Showcase */}
          <div className="mt-14 max-w-4xl mx-auto relative">
            <div className="relative rounded-3xl overflow-hidden border border-cyan-500/30 bg-[#080d1a] shadow-[0_0_65px_-18px_rgba(6,182,212,0.28)]">
              <img
                src="/images/hero-workspace.jpg"
                alt="VP Creations full-stack development workspace with analytics dashboard"
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-[16/9] object-cover block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/70 via-transparent to-[#040711]/20 pointer-events-none" />

              {/* Top-left Brand Tag */}
              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#040711]/85 border border-slate-700/80 backdrop-blur-md">
                <img
                  src="/images/vp-logo.jpg"
                  alt="VP Creations"
                  referrerPolicy="no-referrer"
                  className="w-4 h-4 rounded object-cover"
                />
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-white">
                  VP Creations
                </span>
              </div>

              {/* Bottom-right Status Pill */}
              <div className="hidden sm:inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#040711]/90 border border-slate-700/80 backdrop-blur-md absolute bottom-4 right-4 sm:bottom-5 sm:right-5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="text-[11px] font-mono text-slate-200">
                  Architecture &amp; Deploy Ready
                </span>
                <span className="text-[11px] font-mono text-cyan-400 font-semibold">
                  Full-Stack &amp; AI
                </span>
              </div>
            </div>

            {/* Top-right Floating Card */}
            <div className="hidden md:flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#080d1a]/95 border border-slate-700/80 backdrop-blur-xl shadow-2xl absolute -top-6 -right-6 text-left">
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Production Grade</p>
                <p className="text-[11px] text-slate-400 leading-tight mt-0.5">
                  Scalable Cloud Systems
                </p>
              </div>
            </div>

            {/* Bottom-left Floating Card */}
            <div className="hidden md:flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#080d1a]/95 border border-cyan-500/35 backdrop-blur-xl shadow-2xl absolute -bottom-5 -left-5 text-left">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">100% Client Score</p>
                <p className="text-[11px] text-slate-400 leading-tight mt-0.5">
                  Verified Satisfaction
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO */}
      <section className="py-20 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
                What We Do
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[1.15] text-balance font-['Outfit']">
                We Don't Just Build Websites. We Build Complete Digital Business Solutions.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: 'Websites & Online Stores',
                  text: 'Responsive websites, e-commerce platforms, marketplaces, and customer portals with integrated backends and payments.',
                },
                {
                  title: 'AI & Workflow Automation',
                  text: 'WhatsApp replies, lead routing, email sequences, spreadsheet syncing, approvals, and custom AI assistants.',
                },
                {
                  title: 'Custom Business Software',
                  text: 'GST billing, purchase orders, inventory, ERP, CRM, HR, finance, and industry-specific management software.',
                },
                {
                  title: 'Apps, Design & Cloud Integration',
                  text: 'Mobile applications, intuitive dashboards, API integrations, payment gateways, and reliable cloud deployment.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-[#080d1a] border border-slate-800/80"
                >
                  <h3 className="text-base font-semibold text-white mb-2 font-['Outfit']">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES (Live from Firestore) */}
      <section className="py-24 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeader
              badge="Core Services"
              title="Comprehensive Digital & Technology Capabilities"
              subtitle="Every service category is modular — engage us for one focused build or connect multiple capabilities into one unified business system."
              align="left"
              className="mb-0 md:mb-0"
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Services Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED LIVE PROJECTS (Our Work — directly after Core Services) */}
      <section className="py-24 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeader
              badge="Our Work"
              title="Selected Live Projects"
              subtitle="Production websites and e-commerce platforms launched for real businesses."
              align="left"
              className="mb-0 md:mb-0"
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Projects ({projects.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI & AUTOMATION SHOWCASE */}
      <section className="py-24 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
                AI & Business Automation
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[1.15] text-balance font-['Outfit']">
                Your Business Shouldn't Run on Repetitive Tasks. Let Automation Handle Them.
              </h2>
              <p className="mt-4 text-slate-400 text-base leading-relaxed">
                We automate repetitive workflows, connect your business tools, reduce manual work,
                and help your team focus on what matters most.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                {[
                  'WhatsApp Business Automation',
                  'AI Customer Support Assistants',
                  'Sales & Lead Gen Pipelines',
                  'Email & Follow-Up Workflows',
                  'Google Sheets & Excel Sync',
                  'OCR Invoice & PDF Extraction',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/automation"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Automation Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="rounded-2xl overflow-hidden border border-slate-800/80 aspect-[16/9] bg-[#080d1a]">
                <img
                  src={ASSETS.automationWorkflow}
                  alt="Connected AI and workflow automation system"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 rounded-2xl bg-[#080d1a] border border-slate-800/80">
                <p className="text-xs font-medium text-sky-400 mb-3">
                  Example Flow · {sampleFlow.title}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {sampleFlow.steps.map((s, idx) => (
                    <div key={s.title} className="p-3 rounded-lg bg-[#040711] border border-slate-800/70">
                      <span className="text-[10px] font-mono text-sky-400 block mb-1">
                        0{idx + 1} · {s.stage}
                      </span>
                      <p className="text-xs font-medium text-white leading-snug">{s.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOM SOFTWARE SHOWCASE */}
      <section className="py-24 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-800/80 bg-[#080d1a]">
                <img
                  src={ASSETS.softwareErp}
                  alt="Custom ERP, billing, inventory, and business management software interface"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/85 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
                Custom Software Development
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[1.15] text-balance font-['Outfit']">
                Not Just Ready-Made Software. Software Built Around YOUR Business.
              </h2>
              <p className="mt-4 text-slate-400 text-base leading-relaxed">
                If you can describe your business process, we can help turn it into a custom
                software solution — from GST billing and PO management to full ERP, CRM, HR, and
                multi-branch platforms.
              </p>

              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-xs text-slate-300">
                {SOFTWARE_DELIVERY_PLATFORMS.map((p, idx) => (
                  <React.Fragment key={p}>
                    <span>{p}</span>
                    {idx < SOFTWARE_DELIVERY_PLATFORMS.length - 1 && (
                      <span aria-hidden="true" className="text-slate-600">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/software-solutions"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Software Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BUSINESS SOLUTIONS BY INDUSTRY */}
      <section className="py-20 border-t border-slate-800/60 bg-[#040711]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              badge="Industries"
              title="Business Solutions Across Key Sectors"
              subtitle="Websites, internal software, and automation designed around each industry's operational needs."
              align="left"
              className="mb-0 md:mb-0"
            />
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All 12 Industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES.slice(0, 8).map((ind) => (
              <Link
                key={ind.id}
                to="/industries"
                className="p-5 rounded-xl bg-[#080d1a] border border-slate-800/80 hover:border-sky-500/40 transition-colors"
              >
                <h3 className="text-base font-semibold text-white mb-1.5 font-['Outfit']">
                  {ind.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {ind.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW WE TRANSFORM BUSINESSES (6-Step Process) */}
      <ProcessSection
        badge="How We Transform Businesses"
        title="Understand, Plan, Design, Develop, Deploy & Support"
      />

      {/* 9. WHY CHOOSE VP CREATIONS */}
      <section className="py-24 border-t border-slate-800/60 bg-[#060a16]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Why VP Creations"
            title="A Practical Technology Partner Focused on Working Systems"
            subtitle="Clear engineering, direct communication, and connected digital infrastructure without unnecessary complexity."
            align="left"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_VP.map((item) => (
              <div
                key={item.index}
                className="p-6 rounded-2xl bg-[#080d1a] border border-slate-800/80"
              >
                <span className="text-xs font-mono text-sky-400 tabular-nums block mb-3">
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

      {/* 10. CONTACT CTA + ENQUIRY FORM */}
      <section className="py-24 border-t border-slate-800/60 bg-[#040711]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-sky-400 mb-3">
                  Start Your Project
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[1.15] text-balance font-['Outfit']">
                  Ready to Build or Automate Your Next System?
                </h2>
                <p className="mt-4 text-slate-400 text-base leading-relaxed">
                  Whether you are launching a website, replacing spreadsheets with custom software,
                  or automating repetitive customer enquiries, share your requirements and let's
                  plan the right solution.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800/70 text-sm">
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="tabular-nums">{settings.phone}</span>
                </a>
                <a
                  href={`mailto:${publicEmail}`}
                  className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{publicEmail}</span>
                </a>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
