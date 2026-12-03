/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StoryNavigation, StoryTab } from './components/StoryNavigation';
import { Story1Market } from './components/Story1Market';
import { Story2Customer } from './components/Story2Customer';
import { Story3Technology } from './components/Story3Technology';
import { Story4User } from './components/Story4User';
import { Story5Success } from './components/Story5Success';
import { UcdEngineView } from './components/UcdEngineView';
import { UxMethodologiesMatrixView } from './components/UxMethodologiesMatrixView';
import { UxMethodologyDetailModal } from './components/UxMethodologyDetailModal';
import { AgentCouncilView } from './components/AgentCouncilView';
import { NewAnalysisModal } from './components/NewAnalysisModal';
import { RefineStoryModal } from './components/RefineStoryModal';
import { FullFrameworkData } from './types/framework';
import { UxMethodology } from './data/methodologies';
import { initialCaseStudy } from './data/caseStudies';
import { pulsecareSample, finflowSample } from './data/samples';
import { ExternalLink } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('e2e_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('e2e_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('e2e_theme', 'light');
    }
  }, [isDark]);

  const [frameworkData, setFrameworkData] = useState<FullFrameworkData>(initialCaseStudy);
  const [activeTab, setActiveTab] = useState<StoryTab>('market');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedMethodology, setSelectedMethodology] = useState<UxMethodology | null>(null);
  const [refineModalConfig, setRefineModalConfig] = useState<{
    isOpen: boolean;
    storyIndex: number;
    storyName: string;
  }>({
    isOpen: false,
    storyIndex: 1,
    storyName: 'Market Story',
  });

  const handleSelectSample = (type: 'omnidesk' | 'pulsecare' | 'finflow') => {
    if (type === 'omnidesk') setFrameworkData(initialCaseStudy);
    else if (type === 'pulsecare') setFrameworkData(pulsecareSample);
    else if (type === 'finflow') setFrameworkData(finflowSample);
  };

  const handleOpenRefine = (index: number, name: string) => {
    setRefineModalConfig({
      isOpen: true,
      storyIndex: index,
      storyName: name,
    });
  };

  const getCurrentStoryDataForRefine = () => {
    switch (refineModalConfig.storyIndex) {
      case 1:
        return frameworkData.marketStory;
      case 2:
        return frameworkData.customerStory;
      case 3:
        return frameworkData.technologyStory;
      case 4:
        return frameworkData.userStory;
      case 5:
        return frameworkData.successStory;
      default:
        return {};
    }
  };

  const handleStoryRefined = (refinedStoryData: any) => {
    switch (refineModalConfig.storyIndex) {
      case 1:
        setFrameworkData({ ...frameworkData, marketStory: refinedStoryData });
        break;
      case 2:
        setFrameworkData({ ...frameworkData, customerStory: refinedStoryData });
        break;
      case 3:
        setFrameworkData({ ...frameworkData, technologyStory: refinedStoryData });
        break;
      case 4:
        setFrameworkData({ ...frameworkData, userStory: refinedStoryData });
        break;
      case 5:
        setFrameworkData({ ...frameworkData, successStory: refinedStoryData });
        break;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased flex flex-col transition-colors selection:bg-slate-800 selection:text-white dark:selection:bg-slate-200 dark:selection:text-slate-900">
      {/* Global Header */}
      <Header
        frameworkData={frameworkData}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        onOpenNewModal={() => setIsNewModalOpen(true)}
        onToggleUcdModal={() => setActiveTab('ucd')}
        onToggleMethodologies={() => setActiveTab('methodologies')}
        onToggleAgents={() => setActiveTab('agents')}
        onSelectSample={handleSelectSample}
      />

      {/* Story Navigation Bar */}
      <StoryNavigation activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Story 01: Market */}
        {activeTab === 'market' && (
          <Story1Market
            data={frameworkData.marketStory}
            productContext={frameworkData.productContext}
            onRefineStory={() => handleOpenRefine(1, 'Market Story')}
            onUpdateData={(updated) =>
              setFrameworkData({ ...frameworkData, marketStory: updated })
            }
            onOpenMethodologyDetail={(m) => setSelectedMethodology(m)}
          />
        )}

        {/* Story 02: Customer */}
        {activeTab === 'customer' && (
          <Story2Customer
            data={frameworkData.customerStory}
            productContext={frameworkData.productContext}
            onRefineStory={() => handleOpenRefine(2, 'Customer Story')}
            onUpdateData={(updated) =>
              setFrameworkData({ ...frameworkData, customerStory: updated })
            }
            onOpenMethodologyDetail={(m) => setSelectedMethodology(m)}
          />
        )}

        {/* Story 03: Technology */}
        {activeTab === 'technology' && (
          <Story3Technology
            data={frameworkData.technologyStory}
            productContext={frameworkData.productContext}
            onRefineStory={() => handleOpenRefine(3, 'Technology Story')}
            onUpdateData={(updated) =>
              setFrameworkData({ ...frameworkData, technologyStory: updated })
            }
            onOpenMethodologyDetail={(m) => setSelectedMethodology(m)}
          />
        )}

        {/* Story 04: User */}
        {activeTab === 'user' && (
          <Story4User
            data={frameworkData.userStory}
            productContext={frameworkData.productContext}
            onRefineStory={() => handleOpenRefine(4, 'User Story')}
            onUpdateData={(updated) =>
              setFrameworkData({ ...frameworkData, userStory: updated })
            }
            onOpenMethodologyDetail={(m) => setSelectedMethodology(m)}
          />
        )}

        {/* Story 05: Success */}
        {activeTab === 'success' && (
          <Story5Success
            data={frameworkData.successStory}
            productContext={frameworkData.productContext}
            onRefineStory={() => handleOpenRefine(5, 'Success Story')}
            onUpdateData={(updated) =>
              setFrameworkData({ ...frameworkData, successStory: updated })
            }
            onOpenMethodologyDetail={(m) => setSelectedMethodology(m)}
          />
        )}

        {/* Multi-Agent Council & Swarm View */}
        {activeTab === 'agents' && (
          <AgentCouncilView
            frameworkData={frameworkData}
            onNavigateToStory={(tab) => setActiveTab(tab)}
          />
        )}

        {/* 17 UX Methodologies Matrix View */}
        {activeTab === 'methodologies' && (
          <UxMethodologiesMatrixView
            onNavigateToStory={(tab) => setActiveTab(tab)}
            onOpenMethodologyDetail={(m) => setSelectedMethodology(m)}
          />
        )}

        {/* UCD Practical Engine Overview */}
        {activeTab === 'ucd' && <UcdEngineView frameworkData={frameworkData} />}
      </main>

      {/* Grounding & Methodology Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md py-6 mt-12 text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-900 dark:text-slate-100">E2E Product Design Framework</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
            <span>Created by John Papadami</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
            <a
              href="https://jpapadami.wixsite.com/home/e2e-product-design-framework"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 underline underline-offset-2 transition-colors"
            >
              <span>Original Framework Specification</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            <span>5 Stories (Market · Customer · Tech · User · Success)</span>
            <span aria-hidden="true">/</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-medium">UCD Practical Engine</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <UxMethodologyDetailModal
        methodology={selectedMethodology}
        onClose={() => setSelectedMethodology(null)}
      />

      <NewAnalysisModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onGenerated={(newData) => {
          setFrameworkData(newData);
          setActiveTab('market');
        }}
      />

      <RefineStoryModal
        isOpen={refineModalConfig.isOpen}
        onClose={() =>
          setRefineModalConfig({ ...refineModalConfig, isOpen: false })
        }
        storyIndex={refineModalConfig.storyIndex}
        storyName={refineModalConfig.storyName}
        currentStoryData={getCurrentStoryDataForRefine()}
        productContext={frameworkData.productContext}
        onRefined={handleStoryRefined}
      />
    </div>
  );
}
