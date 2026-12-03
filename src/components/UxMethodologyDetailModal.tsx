import React from 'react';
import { X, BookOpen, Layers, CheckCircle2, TrendingUp, Sparkles, FileText } from 'lucide-react';
import { UxMethodology } from '../data/methodologies';

interface UxMethodologyDetailModalProps {
  methodology: UxMethodology | null;
  onClose: () => void;
}

export const UxMethodologyDetailModal: React.FC<UxMethodologyDetailModalProps> = ({
  methodology,
  onClose,
}) => {
  if (!methodology) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/75 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase font-semibold">
              <span>UX Methodology Playbook</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-slate-500 dark:text-slate-400">{methodology.storyName}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 font-sans">
              {methodology.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close playbook"
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs text-slate-700 dark:text-slate-300">
          {/* Definition */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 uppercase font-semibold">
              Official Papadami Framework Definition
            </span>
            <p className="text-slate-800 dark:text-slate-200 text-xs leading-relaxed font-medium">
              {methodology.definition}
            </p>
          </div>

          {/* Papadami's Personal Note */}
          <div className="p-3.5 rounded-xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/70 dark:bg-indigo-950/30 space-y-1">
            <span className="text-[10px] font-mono text-indigo-700 dark:text-indigo-400 uppercase font-semibold">
              Methodology Context & Architecture Note
            </span>
            <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
              "{methodology.papadamiNote}"
            </p>
          </div>

          {/* How to Execute in Practice */}
          <div className="space-y-2">
            <span className="font-semibold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] block">
              Step-by-Step Execution Protocol
            </span>
            <div className="space-y-1.5">
              {methodology.howToExecute.map((step, sIdx) => (
                <div key={sIdx} className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-start gap-2.5">
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold text-xs mt-0.5 tabular-nums">0{sIdx + 1}.</span>
                  <span className="text-slate-700 dark:text-slate-300 leading-snug">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Deliverables & Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold">
                Produced Artifacts
              </span>
              <ul className="space-y-1 mt-1">
                {methodology.keyArtifacts.map((art, aIdx) => (
                  <li key={aIdx} className="text-slate-700 dark:text-slate-300 flex items-center gap-1.5 text-[11px]">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{art}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold">
                Quantified Metrics
              </span>
              <ul className="space-y-1 mt-1">
                {methodology.metricsProduced.map((met, mIdx) => (
                  <li key={mIdx} className="text-slate-700 dark:text-slate-300 flex items-center gap-1.5 text-[11px]">
                    <TrendingUp className="w-3 h-3 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>{met}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Concrete Real-World Finding */}
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-200 space-y-0.5">
            <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 uppercase font-semibold">
              Concrete Output Example
            </span>
            <p className="text-[11px] leading-snug">
              {methodology.exampleOutput}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end bg-slate-50 dark:bg-slate-950/60">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white text-xs font-semibold transition-colors"
          >
            Close Playbook
          </button>
        </div>
      </div>
    </div>
  );
};
