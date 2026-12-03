import React, { useState } from 'react';
import { X, Sparkles, Loader2, Wand2, Lightbulb } from 'lucide-react';
import { ProjectContext, FullFrameworkData } from '../types/framework';

interface NewAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerated: (data: FullFrameworkData) => void;
}

export const NewAnalysisModal: React.FC<NewAnalysisModalProps> = ({
  isOpen,
  onClose,
  onGenerated,
}) => {
  const [formData, setFormData] = useState<ProjectContext>({
    productName: '',
    industry: '',
    problemStatement: '',
    targetAudience: '',
    strategicObjectives: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [progressStep, setProgressStep] = useState<string>('');

  if (!isOpen) return null;

  const quickPrompts = [
    {
      title: 'DevOps & Cloud Observability',
      productName: 'KubePulse AI',
      industry: 'Cloud Infrastructure & SRE',
      problemStatement: 'Engineers spend 40% of on-call shifts manually correlating microservice distributed traces during Kubernetes cascading failures.',
      targetAudience: 'Site Reliability Engineers, Platform Architects, and DevOps Leads',
      strategicObjectives: 'Provide automated topological root-cause graph synthesis within 30 seconds of an incident, targeting an SUS > 84.',
    },
    {
      title: 'Legal Tech Contract Intelligence',
      productName: 'LexisAI Copilot',
      industry: 'LegalTech & Enterprise Risk',
      problemStatement: 'In-house legal teams are bogged down reviewing 50-page enterprise vendor agreements with hidden indemnity liabilities and GDPR non-compliance.',
      targetAudience: 'General Counsels, Corporate Paralegals, and Procurement Directors',
      strategicObjectives: 'Automate redline risk scoring and deviation alerts against corporate playbooks, cutting contract review cycle times by 70%.',
    },
    {
      title: 'B2B Logistics Freight Orchestration',
      productName: 'CargoFlow Realtime',
      industry: 'Supply Chain & Cold-Chain Logistics',
      problemStatement: 'Freight dispatchers lose visibility into refrigerated temperature excursions across intermodal rail and ocean transport until cargo arrives spoiled.',
      targetAudience: 'Logistics Operations Managers, Fleet Dispatchers, and Pharmaceutical Shippers',
      strategicObjectives: 'Deliver predictive cold-chain deviation alerts with automated carrier re-routing, driving an NPS > +60.',
    },
  ];

  const handleApplyPreset = (preset: typeof quickPrompts[0]) => {
    setFormData({
      productName: preset.productName,
      industry: preset.industry,
      problemStatement: preset.problemStatement,
      targetAudience: preset.targetAudience,
      strategicObjectives: preset.strategicObjectives,
    });
    setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productName.trim() || !formData.problemStatement.trim()) {
      setErrorMessage('Please provide at least a Product Name and Core Problem Statement.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setProgressStep('Synthesizing 01. Market Story & Positioning data points...');

    // Progress simulation for user feedback
    const stepTimer1 = setTimeout(() => {
      setProgressStep('Formulating 02. Customer Story, Blueprints & Use Cases...');
    }, 2500);

    const stepTimer2 = setTimeout(() => {
      setProgressStep('Calculating 03. Technology Feasibility (BCR) & WCAG Specs...');
    }, 5500);

    const stepTimer3 = setTimeout(() => {
      setProgressStep('Auditing 04. User Story & Nielsen 10 Heuristics...');
    }, 8500);

    const stepTimer4 = setTimeout(() => {
      setProgressStep('Computing 05. Success Story John Brooke SUS & KPI Formulas...');
    }, 11500);

    try {
      const response = await fetch('/api/generate-framework', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate framework');
      }

      const resJson = await response.json();
      if (!resJson.data) {
        throw new Error('No data received from Gemini model');
      }

      // Merge productContext
      const completeData: FullFrameworkData = {
        productContext: formData,
        marketStory: resJson.data.marketStory,
        customerStory: resJson.data.customerStory,
        technologyStory: resJson.data.technologyStory,
        userStory: resJson.data.userStory,
        successStory: resJson.data.successStory,
      };

      onGenerated(completeData);
      onClose();
    } catch (err: any) {
      console.error('Generation error:', err);
      setErrorMessage(err.message || 'An error occurred while generating the framework.');
    } finally {
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(stepTimer3);
      clearTimeout(stepTimer4);
      setIsLoading(false);
      setProgressStep('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/75 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>AI Generation Engine</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 font-sans">
              Generate E2E Product Design Framework Data Points
            </h3>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Quick Idea Starters */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span>Quick Preset Inspiration:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(p)}
                  disabled={isLoading}
                  className="text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 bg-slate-50 dark:bg-slate-950/60 hover:bg-indigo-50/40 dark:hover:bg-slate-900 text-xs transition-all"
                >
                  <div className="font-bold text-slate-900 dark:text-white">{p.title}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{p.industry}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Product / Feature Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. NexusFlow AI"
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  disabled={isLoading}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Industry / Domain
                </label>
                <input
                  type="text"
                  placeholder="e.g. FinTech, HealthTech, Developer Tools"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  disabled={isLoading}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Core Problem Statement or Trigger Need *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Describe the real-world friction, current workarounds, and user struggle..."
                value={formData.problemStatement}
                onChange={(e) => setFormData({ ...formData, problemStatement: e.target.value })}
                disabled={isLoading}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Target Audience & Stakeholders
                </label>
                <input
                  type="text"
                  placeholder="e.g. Tier 2 Support Engineers & VP Customer Success"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  disabled={isLoading}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Strategic Objectives & Targets
                </label>
                <input
                  type="text"
                  placeholder="e.g. Slash MTTR by 60%, achieve SUS > 82"
                  value={formData.strategicObjectives}
                  onChange={(e) => setFormData({ ...formData, strategicObjectives: e.target.value })}
                  disabled={isLoading}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80 rounded-xl text-xs text-rose-700 dark:text-rose-200">
                {errorMessage}
              </div>
            )}

            {isLoading && (
              <div className="p-4 bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  <Loader2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 animate-spin" />
                  <span>Synthesizing E2E Framework Stories...</span>
                </div>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400 pl-6">
                  {progressStep}
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors disabled:opacity-50 shadow-sm whitespace-nowrap"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                    <span>Generating Stories...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
                    <span>Generate All 5 Stories</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
