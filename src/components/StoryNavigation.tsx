import React from 'react';
import { Compass, Users, Cpu, Smile, Award, Workflow, BookOpen, Bot } from 'lucide-react';

export type StoryTab = 'market' | 'customer' | 'technology' | 'user' | 'success' | 'methodologies' | 'ucd' | 'agents';

interface StoryNavigationProps {
  activeTab: StoryTab;
  onSelectTab: (tab: StoryTab) => void;
}

export const StoryNavigation: React.FC<StoryNavigationProps> = ({ activeTab, onSelectTab }) => {
  const tabs = [
    {
      id: 'market' as StoryTab,
      number: '01',
      label: 'Market Story',
      sublabel: 'Positioning · Trends · Value Prop',
      icon: Compass,
    },
    {
      id: 'customer' as StoryTab,
      number: '02',
      label: 'Customer Story',
      sublabel: 'Stakeholders · Blueprints · Use Cases',
      icon: Users,
    },
    {
      id: 'technology' as StoryTab,
      number: '03',
      label: 'Technology Story',
      sublabel: 'Feasibility BCR · Stack · WCAG',
      icon: Cpu,
    },
    {
      id: 'user' as StoryTab,
      number: '04',
      label: 'User Story',
      sublabel: 'Personas · Workflows · Heuristics',
      icon: Smile,
    },
    {
      id: 'success' as StoryTab,
      number: '05',
      label: 'Success Story',
      sublabel: 'SUS Score · NPS · KPIs · Roadmap',
      icon: Award,
    },
    {
      id: 'agents' as StoryTab,
      number: 'Co-Pilots',
      label: 'AI Agents Council',
      sublabel: '5 Story Specialists & Review Swarm',
      icon: Bot,
    },
    {
      id: 'methodologies' as StoryTab,
      number: 'Toolkit',
      label: 'UX Methodologies',
      sublabel: '17 Framework Methods & Playbooks',
      icon: BookOpen,
    },
    {
      id: 'ucd' as StoryTab,
      number: 'Engine',
      label: 'UCD Engine',
      sublabel: '5-Step Practical Methodology Matrix',
      icon: Workflow,
    },
  ];

  return (
    <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md sticky top-[65px] z-20 transition-colors" aria-label="E2E Framework Stories Navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 sm:space-x-1.5 overflow-x-auto py-2.5 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all shrink-0 border ${
                  isActive
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100 shadow-sm'
                    : 'bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 border-transparent'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-indigo-600 dark:bg-indigo-600 text-white border border-indigo-500'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[11px] font-mono font-semibold ${
                        isActive ? 'text-indigo-300 dark:text-indigo-600' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {tab.number}
                    </span>
                    <span className="text-xs font-semibold tracking-tight whitespace-nowrap">
                      {tab.label}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] truncate max-w-[130px] hidden md:block ${
                      isActive ? 'text-slate-300 dark:text-slate-600' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {tab.sublabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
