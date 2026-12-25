import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useEnquiries, useServices } from '../../hooks/usePortfolioData';

interface ContactFormProps {
  defaultService?: string;
  defaultIndustry?: string;
}

const REQUIRED_SERVICE_OPTIONS = [
  'Website Development',
  'E-Commerce Development',
  'AI Automation',
  'WhatsApp Automation',
  'Custom Software',
  'Billing Software',
  'ERP / CRM',
  'Mobile App Development',
  'Business Management System',
  'Other',
];

const INDUSTRY_OPTIONS = [
  'Retail & Wholesale',
  'Manufacturing',
  'Automobile & Mobility',
  'Healthcare & Clinics',
  'Education & Institutes',
  'Real Estate',
  'Logistics & Transportation',
  'Hospitality & Hotels',
  'Restaurants & Cafes',
  'Fashion & E-Commerce',
  'Finance & Professional Services',
  'Startups & Enterprises',
  'Other',
];

const BUDGET_OPTIONS = [
  'Under ₹30,000',
  '₹30,000 – ₹75,000',
  '₹75,000 – ₹1,50,000',
  '₹1,50,000 – ₹3,50,000',
  'Above ₹3,50,000 / Enterprise Quote',
  'Not Sure Yet — Need Consultation',
];

const CONTACT_METHODS = ['WhatsApp', 'Phone Call', 'Email', 'Video Consultation'];

export const ContactForm: React.FC<ContactFormProps> = ({ defaultService, defaultIndustry }) => {
  const { submitEnquiry } = useEnquiries();
  const { services } = useServices();

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    industry: defaultIndustry || '',
    serviceRequired: defaultService || 'Website Development',
    budgetRange: '₹30,000 – ₹75,000',
    preferredContactMethod: 'WhatsApp',
    message: '',
  });

  useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, serviceRequired: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (defaultIndustry) {
      setFormData((prev) => ({ ...prev, industry: defaultIndustry }));
    }
  }, [defaultIndustry]);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Merge exact requested options with any extra custom services added via Admin
  const combinedServiceOptions = Array.from(
    new Set([
      ...REQUIRED_SERVICE_OPTIONS,
      ...(defaultService ? [defaultService] : []),
      ...services.map((s) => s.title).filter(Boolean),
    ])
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please enter your full name, email address, and project description.');
      setStatus('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please provide a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      await submitEnquiry({
        name: trimmedName,
        email: trimmedEmail,
        phone: formData.phone.trim() || 'Not provided',
        businessName: formData.businessName.trim() || 'Independent',
        industry: formData.industry || 'Not specified',
        serviceRequired: formData.serviceRequired || 'Website Development',
        budgetRange: formData.budgetRange,
        preferredContactMethod: formData.preferredContactMethod,
        message: trimmedMessage,
      });

      setStatus('success');
      setFormData({
        name: '',
        businessName: '',
        email: '',
        phone: '',
        industry: defaultIndustry || '',
        serviceRequired: defaultService || 'Website Development',
        budgetRange: '₹30,000 – ₹75,000',
        preferredContactMethod: 'WhatsApp',
        message: '',
      });
    } catch (err: any) {
      console.error('Enquiry submission failed:', err);
      let msg = err?.message || 'Unable to submit enquiry right now. Please try WhatsApp or email directly.';
      try {
        const parsed = JSON.parse(msg);
        if (parsed?.error) msg = parsed.error;
      } catch {
        // plain string
      }
      setStatus('error');
      setErrorMessage(msg);
    }
  };

  const inputClasses =
    'w-full px-3.5 py-2.5 rounded-lg bg-[#040711] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors';

  const labelClasses = 'block text-xs font-medium text-slate-300 mb-1.5';

  return (
    <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#080d1a] border border-slate-800/80">
      {status === 'success' ? (
        <div className="text-center py-12 space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-white font-['Outfit']">Enquiry Received</h3>
          <p className="text-slate-400 max-w-md mx-auto text-sm leading-relaxed">
            Thank you for reaching out to VP Creations. Your project requirements have been recorded
            and we will respond via your preferred contact method.
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-colors border border-slate-700 cursor-pointer"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="border-b border-slate-800/80 pb-4">
            <h3 className="text-xl font-semibold text-white font-['Outfit']">
              Start Your Project
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Share your requirements below and we will follow up with a practical plan.
            </p>
          </div>

          {status === 'error' && (
            <div className="p-3.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cf-name" className={labelClasses}>
                Full Name <span className="text-sky-400">*</span>
              </label>
              <input
                id="cf-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your full name"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="cf-company" className={labelClasses}>
                Company Name
              </label>
              <input
                id="cf-company"
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="Your business or brand"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="cf-email" className={labelClasses}>
                Email Address <span className="text-sky-400">*</span>
              </label>
              <input
                id="cf-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@company.com"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="cf-phone" className={labelClasses}>
                Phone Number / WhatsApp
              </label>
              <input
                id="cf-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className={inputClasses}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cf-industry" className={labelClasses}>
                Industry
              </label>
              <select
                id="cf-industry"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className={inputClasses}
              >
                <option value="" className="bg-slate-950 text-slate-400">
                  Select your industry
                </option>
                {INDUSTRY_OPTIONS.map((ind) => (
                  <option key={ind} value={ind} className="bg-slate-950 text-white">
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cf-service" className={labelClasses}>
                Required Service
              </label>
              <select
                id="cf-service"
                value={formData.serviceRequired}
                onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                className={inputClasses}
              >
                {combinedServiceOptions.map((srv) => (
                  <option key={srv} value={srv} className="bg-slate-950 text-white">
                    {srv}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cf-budget" className={labelClasses}>
                Estimated Budget
              </label>
              <select
                id="cf-budget"
                value={formData.budgetRange}
                onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                className={inputClasses}
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-slate-950 text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cf-method" className={labelClasses}>
                Preferred Contact Method
              </label>
              <select
                id="cf-method"
                value={formData.preferredContactMethod}
                onChange={(e) =>
                  setFormData({ ...formData, preferredContactMethod: e.target.value })
                }
                className={inputClasses}
              >
                {CONTACT_METHODS.map((m) => (
                  <option key={m} value={m} className="bg-slate-950 text-white">
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cf-message" className={labelClasses}>
              Project Description <span className="text-sky-400">*</span>
            </label>
            <textarea
              id="cf-message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Describe your workflow, goals, required features, or manual tasks you want to automate..."
              className={inputClasses}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-3.5 px-6 rounded-lg font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Project Enquiry</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
