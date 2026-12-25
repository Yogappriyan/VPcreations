import React, { useState, useEffect } from 'react';
import { AlertCircle, Loader2, Plus, Trash2 } from 'lucide-react';
import { Service, ServiceSubItem, ServiceWorkflowExample, Skill, Experience, Testimonial } from '../../types';
import { Modal } from '../common/Modal';
import { sanitizeSlug } from '../../lib/utils';
import { AVAILABLE_SERVICE_ICONS, getServiceIcon } from '../../lib/serviceIcons';

type ServiceEditorTab = 'basics' | 'deliverables' | 'modules' | 'flows';

// --- SERVICE MODAL ---
interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceToEdit?: Service | null;
  onSave: (service: Service) => Promise<void>;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  isOpen,
  onClose,
  serviceToEdit,
  onSave
}) => {
  const [activeTab, setActiveTab] = useState<ServiceEditorTab>('basics');
  const [formData, setFormData] = useState<Partial<Service>>({
    title: '',
    slug: '',
    category: '',
    subtitle: '',
    description: '',
    businessProblem: '',
    howItWorks: '',
    icon: 'Globe',
    featured: true,
    order: 1
  });
  const [featuresText, setFeaturesText] = useState('');
  const [benefitsText, setBenefitsText] = useState('');
  const [techText, setTechText] = useState('');
  const [deliveryText, setDeliveryText] = useState('');
  const [subServices, setSubServices] = useState<ServiceSubItem[]>([]);
  const [examples, setExamples] = useState<ServiceWorkflowExample[]>([]);
  const [processSteps, setProcessSteps] = useState<{ step: string; title: string; desc: string }[]>([]);
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setSaving(false);
    setActiveTab('basics');
    if (serviceToEdit) {
      setFormData(serviceToEdit);
      setFeaturesText((serviceToEdit.features || []).join('\n'));
      setBenefitsText((serviceToEdit.benefits || []).join('\n'));
      setTechText((serviceToEdit.technologies || []).join(', '));
      setDeliveryText((serviceToEdit.deliveryTypes || []).join('\n'));
      setSubServices(serviceToEdit.subServices ? serviceToEdit.subServices.map((s) => ({ ...s, features: [...(s.features || [])] })) : []);
      setExamples(serviceToEdit.examples ? serviceToEdit.examples.map((ex) => ({ ...ex, steps: [...(ex.steps || [])] })) : []);
      setProcessSteps(serviceToEdit.developmentProcess ? serviceToEdit.developmentProcess.map((p) => ({ ...p })) : []);
      setFaqs(serviceToEdit.faq ? serviceToEdit.faq.map((f) => ({ ...f })) : []);
    } else {
      setFormData({
        title: '',
        slug: '',
        category: '',
        subtitle: '',
        description: '',
        businessProblem: '',
        howItWorks: '',
        icon: 'Globe',
        featured: true,
        order: 1
      });
      setFeaturesText('');
      setBenefitsText('');
      setTechText('');
      setDeliveryText('');
      setSubServices([]);
      setExamples([]);
      setProcessSteps([]);
      setFaqs([]);
    }
  }, [serviceToEdit, isOpen]);

  const handleTitleChange = (val: string) => {
    const slug = sanitizeSlug(val);
    setFormData((prev) => ({
      ...prev,
      title: val,
      slug: serviceToEdit ? prev.slug : slug
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedTitle = (formData.title || '').trim();
    const finalSlug = sanitizeSlug(formData.slug || trimmedTitle);
    if (!trimmedTitle || !finalSlug) {
      setActiveTab('basics');
      setError('Service title and slug are required.');
      return;
    }

    const service: Service = {
      ...(serviceToEdit || {}),
      id: serviceToEdit?.id || 'serv-' + Date.now(),
      title: trimmedTitle,
      slug: finalSlug,
      category: (formData.category || '').trim() || undefined,
      subtitle: (formData.subtitle || '').trim() || undefined,
      description: (formData.description || '').trim(),
      businessProblem: (formData.businessProblem || '').trim() || undefined,
      howItWorks: (formData.howItWorks || '').trim() || undefined,
      icon: formData.icon || 'Globe',
      features: featuresText.split('\n').map((s) => s.trim()).filter(Boolean),
      benefits: benefitsText.split('\n').map((s) => s.trim()).filter(Boolean),
      technologies: techText.split(',').map((s) => s.trim()).filter(Boolean),
      deliveryTypes: deliveryText.split('\n').map((s) => s.trim()).filter(Boolean),
      subServices: subServices
        .filter((item) => item.title.trim())
        .map((item) => ({
          title: item.title.trim(),
          description: item.description.trim(),
          features: (item.features || []).map((f) => f.trim()).filter(Boolean),
        })),
      examples: examples
        .filter((ex) => ex.title.trim())
        .map((ex) => ({
          title: ex.title.trim(),
          steps: (ex.steps || []).map((st) => st.trim()).filter(Boolean),
        })),
      developmentProcess: processSteps
        .filter((p) => p.title.trim())
        .map((p, idx) => ({
          step: p.step.trim() || String(idx + 1).padStart(2, '0'),
          title: p.title.trim(),
          desc: p.desc.trim(),
        })),
      faq: faqs
        .filter((f) => f.question.trim() && f.answer.trim())
        .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() })),
      featured: !!formData.featured,
      order: Number(formData.order) || 1,
      createdAt: serviceToEdit?.createdAt || new Date().toISOString()
    };

    setSaving(true);
    try {
      await onSave(service);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const PreviewIcon = getServiceIcon(formData.icon);

  const tabs: { id: ServiceEditorTab; label: string }[] = [
    { id: 'basics', label: 'Basics' },
    { id: 'deliverables', label: 'Deliverables & Tech' },
    { id: 'modules', label: `Modules (${subServices.length})` },
    { id: 'flows', label: 'Workflows & FAQ' }
  ];

  const inputClass =
    'w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-sky-400 focus:outline-none';
  const labelClass = 'block text-xs font-medium text-slate-300 mb-1';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={serviceToEdit ? `Edit Service: ${serviceToEdit.title}` : 'Add New Service'}
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-sky-400 text-slate-950'
                  : 'bg-slate-900 text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: BASICS */}
        {activeTab === 'basics' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Service Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title || ''}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>URL Slug *</label>
                <input
                  type="text"
                  required
                  value={formData.slug || ''}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Category</label>
                <input
                  type="text"
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g. AI & Automation"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Icon</label>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                    <PreviewIcon className="w-4 h-4" />
                  </div>
                  <select
                    value={formData.icon || 'Globe'}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className={inputClass}
                  >
                    {AVAILABLE_SERVICE_ICONS.map((iconName) => (
                      <option key={iconName} value={iconName}>
                        {iconName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Display Order</label>
                <input
                  type="number"
                  value={formData.order ?? 1}
                  onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                  className={`${inputClass} font-mono`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Subtitle (Short Card Summary)</label>
              <input
                type="text"
                value={formData.subtitle || ''}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                placeholder="One-line summary shown on cards and hero"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Full Description</label>
              <textarea
                rows={3}
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Business Problem Solved</label>
                <textarea
                  rows={2}
                  value={formData.businessProblem || ''}
                  onChange={(e) => setFormData({ ...formData, businessProblem: e.target.value })}
                  className={`${inputClass} text-xs`}
                />
              </div>
              <div>
                <label className={labelClass}>How It Works</label>
                <textarea
                  rows={2}
                  value={formData.howItWorks || ''}
                  onChange={(e) => setFormData({ ...formData, howItWorks: e.target.value })}
                  className={`${inputClass} text-xs`}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="featured_service"
                checked={!!formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="rounded bg-slate-950 border-slate-800 text-sky-400 focus:ring-sky-400 w-4 h-4"
              />
              <label htmlFor="featured_service" className="text-sm text-slate-300 cursor-pointer">
                Featured Service
              </label>
            </div>
          </div>
        )}

        {/* TAB 2: DELIVERABLES & TECH */}
        {activeTab === 'deliverables' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Key Deliverables (one per line)</label>
                <textarea
                  rows={6}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className={`${inputClass} text-xs`}
                />
              </div>
              <div>
                <label className={labelClass}>Business Benefits (one per line)</label>
                <textarea
                  rows={6}
                  value={benefitsText}
                  onChange={(e) => setBenefitsText(e.target.value)}
                  className={`${inputClass} text-xs`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Delivery Formats / Platforms (one per line)</label>
              <textarea
                rows={3}
                value={deliveryText}
                onChange={(e) => setDeliveryText(e.target.value)}
                placeholder="Web Applications&#10;Desktop Software&#10;Mobile Apps"
                className={`${inputClass} text-xs`}
              />
            </div>

            <div>
              <label className={labelClass}>Technologies (comma separated)</label>
              <input
                type="text"
                value={techText}
                onChange={(e) => setTechText(e.target.value)}
                placeholder="React, TypeScript, Node.js, Firebase"
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>
        )}

        {/* TAB 3: SUB-SERVICES / MODULES */}
        {activeTab === 'modules' && (
          <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-400">
                Add or edit individual sub-services or software modules listed inside this service page.
              </p>
              <button
                type="button"
                onClick={() =>
                  setSubServices((prev) => [...prev, { title: '', description: '', features: [] }])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Module
              </button>
            </div>

            {subServices.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center border border-dashed border-slate-800 rounded-xl">
                No modules added yet. Click "Add Module" to add a sub-service.
              </p>
            ) : (
              subServices.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-sky-400">Module {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setSubServices((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-rose-400 hover:text-rose-300 cursor-pointer"
                      aria-label="Remove module"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Module title"
                    value={item.title}
                    onChange={(e) =>
                      setSubServices((prev) =>
                        prev.map((m, i) => (i === idx ? { ...m, title: e.target.value } : m))
                      )
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Short description"
                    value={item.description}
                    onChange={(e) =>
                      setSubServices((prev) =>
                        prev.map((m, i) => (i === idx ? { ...m, description: e.target.value } : m))
                      )
                    }
                    className={`${inputClass} text-xs`}
                  />
                  <textarea
                    rows={2}
                    placeholder="Key bullet points (one per line)"
                    value={(item.features || []).join('\n')}
                    onChange={(e) =>
                      setSubServices((prev) =>
                        prev.map((m, i) =>
                          i === idx ? { ...m, features: e.target.value.split('\n') } : m
                        )
                      )
                    }
                    className={`${inputClass} text-xs`}
                  />
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: WORKFLOW EXAMPLES, PROCESS & FAQ */}
        {activeTab === 'flows' && (
          <div className="space-y-6 max-h-[55vh] overflow-y-auto pr-1">
            {/* Workflow Examples */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-white">Real-World Workflow Examples</h4>
                <button
                  type="button"
                  onClick={() => setExamples((prev) => [...prev, { title: '', steps: [] }])}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Flow
                </button>
              </div>
              {examples.map((ex, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-sky-400">Example {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setExamples((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Example title"
                    value={ex.title}
                    onChange={(e) =>
                      setExamples((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item))
                      )
                    }
                    className={`${inputClass} text-xs`}
                  />
                  <textarea
                    rows={3}
                    placeholder="Steps in order (one step per line)"
                    value={(ex.steps || []).join('\n')}
                    onChange={(e) =>
                      setExamples((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, steps: e.target.value.split('\n') } : item
                        )
                      )
                    }
                    className={`${inputClass} text-xs`}
                  />
                </div>
              ))}
            </div>

            {/* Process Steps */}
            <div className="space-y-3 border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-white">Delivery Process Steps</h4>
                <button
                  type="button"
                  onClick={() =>
                    setProcessSteps((prev) => [
                      ...prev,
                      { step: String(prev.length + 1).padStart(2, '0'), title: '', desc: '' }
                    ])
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Step
                </button>
              </div>
              {processSteps.map((ps, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <input
                    type="text"
                    value={ps.step}
                    onChange={(e) =>
                      setProcessSteps((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, step: e.target.value } : item))
                      )
                    }
                    className={`${inputClass} sm:col-span-2 text-xs font-mono`}
                    placeholder="01"
                  />
                  <input
                    type="text"
                    value={ps.title}
                    onChange={(e) =>
                      setProcessSteps((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item))
                      )
                    }
                    className={`${inputClass} sm:col-span-4 text-xs`}
                    placeholder="Step title"
                  />
                  <input
                    type="text"
                    value={ps.desc}
                    onChange={(e) =>
                      setProcessSteps((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, desc: e.target.value } : item))
                      )
                    }
                    className={`${inputClass} sm:col-span-5 text-xs`}
                    placeholder="Short description"
                  />
                  <button
                    type="button"
                    onClick={() => setProcessSteps((prev) => prev.filter((_, i) => i !== idx))}
                    className="sm:col-span-1 flex justify-end text-rose-400 hover:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* FAQs */}
            <div className="space-y-3 border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-white">FAQs</h4>
                <button
                  type="button"
                  onClick={() => setFaqs((prev) => [...prev, { question: '', answer: '' }])}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add FAQ
                </button>
              </div>
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-sky-400">FAQ {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Question"
                    value={faq.question}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, question: e.target.value } : item))
                      )
                    }
                    className={`${inputClass} text-xs`}
                  />
                  <textarea
                    rows={2}
                    placeholder="Answer"
                    value={faq.answer}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, answer: e.target.value } : item))
                      )
                    }
                    className={`${inputClass} text-xs`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="px-4 py-2 text-sm text-slate-400 hover:text-white cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg cursor-pointer disabled:opacity-50 inline-flex items-center gap-2"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {saving ? 'Publishing Live...' : 'Save Service'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// --- SKILL MODAL ---
interface SkillModalProps {
  isOpen: boolean;
  onClose: () => void;
  skillToEdit?: Skill | null;
  onSave: (skill: Skill) => Promise<void>;
}

export const SkillModal: React.FC<SkillModalProps> = ({
  isOpen,
  onClose,
  skillToEdit,
  onSave
}) => {
  const [formData, setFormData] = useState<Partial<Skill>>({
    name: '',
    category: 'Frontend',
    level: 90,
    order: 1
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setSaving(false);
    if (skillToEdit) {
      setFormData(skillToEdit);
    } else {
      setFormData({ name: '', category: 'Frontend', level: 90, order: 1 });
    }
  }, [skillToEdit, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedName = (formData.name || '').trim();
    if (!trimmedName) {
      setError('Skill name is required.');
      return;
    }

    const skill: Skill = {
      ...(skillToEdit || {}),
      id: skillToEdit?.id || 'skill-' + Date.now(),
      name: trimmedName,
      category: formData.category || 'Frontend',
      level: Number(formData.level) || 80,
      order: Number(formData.order) || 1
    };

    setSaving(true);
    try {
      await onSave(skill);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to save skill.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={skillToEdit ? 'Edit Skill' : 'Add Skill'} maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Skill Name *</label>
          <input
            type="text"
            required
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. React.js, TypeScript"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Category</label>
          <select
            value={formData.category || 'Frontend'}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as Skill['category'] })}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          >
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Database">Database</option>
            <option value="Payments">Payments</option>
            <option value="Automation">Automation</option>
            <option value="Deployment">Deployment</option>
            <option value="AI">AI</option>
          </select>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-mono text-slate-300 uppercase">Proficiency Level (%)</label>
            <span className="text-xs font-mono text-cyan-400 font-bold">{formData.level}%</span>
          </div>
          <input
            type="range"
            min="40"
            max="100"
            value={formData.level ?? 90}
            onChange={(e) => setFormData({ ...formData, level: Number(e.target.value) })}
            className="w-full accent-cyan-400"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Order</label>
          <input
            type="number"
            value={formData.order ?? 1}
            onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none font-mono"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button type="button" onClick={onClose} disabled={saving} className="px-4 py-2 text-sm text-slate-400 hover:text-white">Cancel</button>
          <button type="submit" disabled={saving} className="px-5 py-2 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg cursor-pointer disabled:opacity-50 inline-flex items-center gap-2">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {saving ? 'Saving...' : 'Save Skill'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// --- EXPERIENCE MODAL ---
interface ExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  expToEdit?: Experience | null;
  onSave: (exp: Experience) => Promise<void>;
}

export const ExperienceModal: React.FC<ExperienceModalProps> = ({
  isOpen,
  onClose,
  expToEdit,
  onSave
}) => {
  const [formData, setFormData] = useState<Partial<Experience>>({
    year: '2026',
    title: '',
    role: 'Full Stack Developer',
    description: '',
    technologies: [],
    order: 1
  });
  const [techText, setTechText] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setSaving(false);
    if (expToEdit) {
      setFormData(expToEdit);
      setTechText((expToEdit.technologies || []).join(', '));
    } else {
      setFormData({ year: '2026', title: '', role: 'Full Stack Developer', description: '', technologies: [], order: 1 });
      setTechText('');
    }
  }, [expToEdit, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedTitle = (formData.title || '').trim();
    const trimmedYear = (formData.year || '').trim();
    if (!trimmedTitle || !trimmedYear) {
      setError('Year and milestone title are required.');
      return;
    }

    const exp: Experience = {
      ...(expToEdit || {}),
      id: expToEdit?.id || 'exp-' + Date.now(),
      year: trimmedYear,
      title: trimmedTitle,
      role: (formData.role || '').trim(),
      description: (formData.description || '').trim(),
      technologies: techText.split(',').map(s => s.trim()).filter(Boolean),
      order: Number(formData.order) || 1
    };

    setSaving(true);
    try {
      await onSave(exp);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to save milestone.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={expToEdit ? 'Edit Experience' : 'Add Experience'} maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Year *</label>
            <input
              type="text"
              required
              value={formData.year || ''}
              onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              placeholder="e.g. 2026"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Order</label>
            <input
              type="number"
              value={formData.order ?? 1}
              onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Title / Milestone *</label>
          <input
            type="text"
            required
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. AI Integrations & Automation Specialist"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Role / Designation</label>
          <input
            type="text"
            value={formData.role || ''}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            placeholder="e.g. Lead Developer"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Description</label>
          <textarea
            rows={3}
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Technologies (comma separated)</label>
          <input
            type="text"
            value={techText}
            onChange={(e) => setTechText(e.target.value)}
            placeholder="React, n8n, AI APIs, Firebase"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none font-mono"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button type="button" onClick={onClose} disabled={saving} className="px-4 py-2 text-sm text-slate-400 hover:text-white">Cancel</button>
          <button type="submit" disabled={saving} className="px-5 py-2 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg cursor-pointer disabled:opacity-50 inline-flex items-center gap-2">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {saving ? 'Saving...' : 'Save Milestone'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// --- TESTIMONIAL MODAL ---
interface TestimonialModalProps {
  isOpen: boolean;
  onClose: () => void;
  testToEdit?: Testimonial | null;
  onSave: (test: Testimonial) => Promise<void>;
}

export const TestimonialModal: React.FC<TestimonialModalProps> = ({
  isOpen,
  onClose,
  testToEdit,
  onSave
}) => {
  const [formData, setFormData] = useState<Partial<Testimonial>>({
    clientName: '',
    business: '',
    testimonial: '',
    rating: 5,
    featured: true
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setSaving(false);
    if (testToEdit) {
      setFormData(testToEdit);
    } else {
      setFormData({ clientName: '', business: '', testimonial: '', rating: 5, featured: true });
    }
  }, [testToEdit, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedName = (formData.clientName || '').trim();
    const trimmedContent = (formData.testimonial || '').trim();
    if (!trimmedName || !trimmedContent) {
      setError('Client name and testimonial content are required.');
      return;
    }

    const item: Testimonial = {
      ...(testToEdit || {}),
      id: testToEdit?.id || 'test-' + Date.now(),
      clientName: trimmedName,
      business: (formData.business || '').trim(),
      testimonial: trimmedContent,
      rating: Number(formData.rating) || 5,
      featured: !!formData.featured,
      createdAt: testToEdit?.createdAt || new Date().toISOString()
    };

    setSaving(true);
    try {
      await onSave(item);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to save testimonial.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={testToEdit ? 'Edit Testimonial' : 'Add Testimonial'} maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Client Name *</label>
          <input
            type="text"
            required
            value={formData.clientName || ''}
            onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
            placeholder="e.g. Rahul Sharma"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Business / Designation</label>
          <input
            type="text"
            value={formData.business || ''}
            onChange={(e) => setFormData({ ...formData, business: e.target.value })}
            placeholder="e.g. Founder at TopFashion"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Testimonial Content *</label>
          <textarea
            required
            rows={3}
            value={formData.testimonial || ''}
            onChange={(e) => setFormData({ ...formData, testimonial: e.target.value })}
            placeholder="Describe the collaboration, speed, results, and satisfaction..."
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-300 uppercase mb-1">Rating (Stars: 1 - 5)</label>
          <select
            value={formData.rating ?? 5}
            onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-cyan-400 focus:outline-none"
          >
            <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
            <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
            <option value={3}>⭐⭐⭐ (3 Stars)</option>
          </select>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <input
            type="checkbox"
            id="featured_test"
            checked={!!formData.featured}
            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            className="rounded bg-slate-950 border-slate-800 text-cyan-400 focus:ring-cyan-400 w-4 h-4"
          />
          <label htmlFor="featured_test" className="text-sm text-slate-300 cursor-pointer">
            Feature on Homepage
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button type="button" onClick={onClose} disabled={saving} className="px-4 py-2 text-sm text-slate-400 hover:text-white">Cancel</button>
          <button type="submit" disabled={saving} className="px-5 py-2 text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg cursor-pointer disabled:opacity-50 inline-flex items-center gap-2">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {saving ? 'Saving...' : 'Save Story'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
