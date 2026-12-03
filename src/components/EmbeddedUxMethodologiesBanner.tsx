import React, { useState } from 'react';
import { Sparkles, Layers, BookOpen, CheckCircle, ChevronDown, ChevronUp, ExternalLink, ArrowRight } from 'lucide-react';
import { UX_METHODOLOGIES, STORY_METHODOLOGIES_MAP, UxMethodology } from '../data/methodologies';

interface EmbeddedUxMethodologiesBannerProps {
  storyIndex: 1 | 2 | 3 | 4 | 5;
  storyName: string;
  activeMethodologyFilter?: string | null;
  onSelectMethodologyFilter?: (methodologyId: string | null) => void;
  onOpenMethodologyDetail?: (methodology: UxMethodology) => void;
}

export const EmbeddedUxMethodologiesBanner: React.FC<EmbeddedUxMethodologiesBannerProps> = ({
  storyIndex,
  storyName,
  activeMethodologyFilter,
  onSelectMethodologyFilter,
  onOpenMethodologyDetail,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const methodologyIds = STORY_METHODOLOGIES_MAP[storyIndex] || [];
  const methodologies = methodologyIds.map(id => UX_METHODOLOGIES[id]).filter(Boolean);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-xs transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-mono font-bold text-xs shrink-0">
            UX
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                Embedded UX Methodologies
              </span>
              <span className="text-[10px] font-mono bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60 font-medium">
                {methodologies.length} Active in {storyName}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              John Papadami framework methodologies executed to generate the data points below
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium px-2.5 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
          >
            <span>{isExpanded ? 'Collapse Methodologies' : 'Explore Methodologies'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Methodology Chips / Quick Filter */}
      <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mr-1 hidden sm:inline">Filter by UX Method:</span>
        <button
          onClick={() => onSelectMethodologyFilter && onSelectMethodologyFilter(null)}
          className={`px-2.5 py-1 rounded-lg text-xs transition-all ${
            !activeMethodologyFilter
              ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-medium shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700'
          }`}
        >
          All Methods ({methodologies.length})
        </button>

        {methodologies.map((m) => {
          const isActive = activeMethodologyFilter === m.id;
          return (
            <div key={m.id} className="inline-flex items-center">
              <button
                onClick={() => onSelectMethodologyFilter && onSelectMethodologyFilter(isActive ? null : m.id)}
                className={`px-2.5 py-1 rounded-lg text-xs transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-300 dark:border-emerald-700 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700'
                }`}
                title={`Filter story data generated via ${m.name}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <span>{m.name}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Expanded Methodology Playbook Cards */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
          {methodologies.map((m) => (
            <div
              key={m.id}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-2 text-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white text-xs">{m.name}</span>
                  <button
                    onClick={() => onOpenMethodologyDetail && onOpenMethodologyDetail(m)}
                    className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 underline flex items-center gap-0.5"
                  >
                    <span>Playbook</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </button>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                  {m.definition}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1 text-[11px]">
                <div className="text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Key Artifact:</span> {m.keyArtifacts[0]}
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Metric:</span> {m.metricsProduced[0]}
                </div>
                <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400 italic">
                  "{m.exampleOutput}"
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
