import React, { useState } from 'react';
import { Sparkles, Download, Layers, BookOpen, Check, Copy, Bot, Sun, Moon } from 'lucide-react';
import { FullFrameworkData } from '../types/framework';

interface HeaderProps {
  frameworkData: FullFrameworkData;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenNewModal: () => void;
  onToggleUcdModal: () => void;
  onToggleMethodologies?: () => void;
  onToggleAgents?: () => void;
  onSelectSample: (type: 'omnidesk' | 'pulsecare' | 'finflow') => void;
}

export const Header: React.FC<HeaderProps> = ({
  frameworkData,
  isDark,
  onToggleTheme,
  onOpenNewModal,
  onToggleUcdModal,
  onToggleMethodologies,
  onToggleAgents,
  onSelectSample,
}) => {
  const [copied, setCopied] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);

  const handleCopyMarkdown = () => {
    const md = generateMarkdown(frameworkData);
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const jsonStr = JSON.stringify(frameworkData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${frameworkData.productContext.productName.toLowerCase().replace(/\s+/g, '-')}-e2e-framework.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportMenuOpen(false);
  };

  const handleDownloadMarkdown = () => {
    const md = generateMarkdown(frameworkData);
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${frameworkData.productContext.productName.toLowerCase().replace(/\s+/g, '-')}-e2e-specification.md`;
    a.click();
    URL.revokeObjectURL(url);
    setExportMenuOpen(false);
  };

  const handlePrint = () => {
    window.print();
    setExportMenuOpen(false);
  };

  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md sticky top-0 z-30 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Brand & Framework Title */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 shadow-xs overflow-hidden p-0.5">
              <img
                src="/assets/aistudio/E2E_Logo_6a972f12.png"
                alt="E2E Product Design Studio logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white font-sans whitespace-nowrap">
                  E2E Product Design Studio
                </h1>
                <span className="text-slate-300 dark:text-slate-700 font-normal">/</span>
                <span className="text-xs font-mono text-indigo-700 dark:text-indigo-300 font-medium bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800/80 whitespace-nowrap">
                  {frameworkData.productContext.productName}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="text-slate-700 dark:text-slate-300">John Papadami Framework</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                <span>5 Core Stories</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-medium">AI Agents & UCD Engine</span>
              </div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Sample Selector */}
            <div className="flex items-center text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
              <span className="px-2 py-1 text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">Presets:</span>
              <button
                onClick={() => onSelectSample('omnidesk')}
                className="px-2.5 py-1 rounded-md text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
                title="Enterprise Support & Incident AI"
              >
                OmniDesk
              </button>
              <button
                onClick={() => onSelectSample('pulsecare')}
                className="px-2.5 py-1 rounded-md text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
                title="Remote Chronic Care HealthTech"
              >
                PulseCare
              </button>
              <button
                onClick={() => onSelectSample('finflow')}
                className="px-2.5 py-1 rounded-md text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
                title="Autonomous Wealth & Portfolio AI"
              >
                FinFlow
              </button>
            </div>

            {/* AI Agents Council Button */}
            {onToggleAgents && (
              <button
                onClick={onToggleAgents}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                title="Convene the 5-Agent Council Review & Cross-Story Swarm"
              >
                <Bot className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>AI Agents</span>
              </button>
            )}

            {/* UX Methodologies Matrix Button */}
            {onToggleMethodologies && (
              <button
                onClick={onToggleMethodologies}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                title="View all 17 embedded UX methodologies across the 5 stories"
              >
                <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>UX Playbook</span>
              </button>
            )}

            {/* Framework Engine Explainer Button */}
            <button
              onClick={onToggleUcdModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span>UCD Engine</span>
            </button>

            {/* Export Menu Dropdown */}
            <div className="relative">
              <button
                onClick={() => setExportMenuOpen(!exportMenuOpen)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>Export</span>
              </button>
              {exportMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1 z-40 text-xs divide-y divide-slate-100 dark:divide-slate-800">
                  <div className="py-1">
                    <button
                      onClick={handleCopyMarkdown}
                      className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white flex items-center justify-between"
                    >
                      <span>{copied ? 'Copied to Clipboard!' : 'Copy as Markdown'}</span>
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                    </button>
                    <button
                      onClick={handleDownloadMarkdown}
                      className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                    >
                      Download Markdown (.md)
                    </button>
                    <button
                      onClick={handleDownloadJson}
                      className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                    >
                      Download JSON Data (.json)
                    </button>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={handlePrint}
                      className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                    >
                      Print / Save as PDF
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg transition-colors border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Generate New Analysis */}
            <button
              onClick={onOpenNewModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate AI Framework</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

function generateMarkdown(data: FullFrameworkData): string {
  const p = data.productContext;
  return `# E2E Product Design Specification: ${p.productName}
**Framework**: John Papadami E2E Product Design Framework
**Industry**: ${p.industry}
**Core Problem**: ${p.problemStatement}
**Target Audience**: ${p.targetAudience}
**Strategic Objectives**: ${p.strategicObjectives}

---

## 01. Market Story
**Assigned AI Agent**: Vance Thorne (Principal Market Strategist & Competitive Intel Agent)
- **Current Market State**: ${data.marketStory.marketPositioning.currentMarketState}
- **Target Segment**: ${data.marketStory.marketPositioning.targetSegment}
- **Targeting Rationale**: ${data.marketStory.marketPositioning.targetingRationale}
- **Value Proposition**: ${data.marketStory.marketPositioning.valueProposition}
- **Transformation Thesis**: ${data.marketStory.marketPositioning.transformationThesis}
- **Market Sizing**: TAM: ${data.marketStory.marketPositioning.tamSamSom.tam} | SAM: ${data.marketStory.marketPositioning.tamSamSom.sam} | SOM: ${data.marketStory.marketPositioning.tamSamSom.som}

### Competitive Analysis
${data.marketStory.competitiveAnalysis.map(c => `### ${c.name} (Threat: ${c.threatLevel})
- **UX Strengths**: ${c.uxStrengths.join(', ')}
- **Design Patterns**: ${c.designPatterns}
- **IA Gaps**: ${c.informationArchitectureGaps.join(', ')}
- **Pricing**: ${c.pricingModel}
`).join('\n')}

---

## 02. Customer Story
**Assigned AI Agent**: Dr. Elena Rostova (Staff Service Designer & Ethnographer Agent)
- **Customer Segment**: ${data.customerStory.customerProfile.segmentTier} (${data.customerStory.customerProfile.companySize})
- **Business Goals**: ${data.customerStory.customerProfile.businessGoals.join('; ')}

### Stakeholders
${data.customerStory.stakeholderEcosystem.map(s => `- **${s.role}** (${s.category}, Influence: ${s.influenceLevel}): ${s.goals}. Friction: ${s.keyFriction}`).join('\n')}

### Core Pain Points
${data.customerStory.painPoints.map(pp => `- **${pp.title}** [Severity: ${pp.severity}, Frequency: ${pp.frequency}]: ${pp.description} (Workaround: ${pp.currentWorkaround})`).join('\n')}

---

## 03. Technology Story
**Assigned AI Agent**: Marcus Chen (Principal Systems Architect & Feasibility Agent)
- **Design System**: ${data.technologyStory.designSystemSpec.designSystemBase}
- **Benefit-Cost Ratio (BCR)**: ${data.technologyStory.feasibilityAssessment.benefitCostRatio.bcrRatio} (Verdict: ${data.technologyStory.feasibilityAssessment.benefitCostRatio.verdict})
- **WCAG Target**: ${data.technologyStory.accessibilityAuditPlan.wcagTarget}

### Tech Architecture
- **Frontend**: ${data.technologyStory.technicalArchitecture.frontendStack}
- **Backend**: ${data.technologyStory.technicalArchitecture.backendStack}
- **AI Integration**: ${data.technologyStory.technicalArchitecture.aiIntegration.modelOrService}

---

## 04. User Story
**Assigned AI Agent**: Aria Morales (Staff UX Researcher & Interaction Architect Agent)
### User Personas
${data.userStory.userPersonas.map(u => `### ${u.name} - ${u.role} (${u.techSavviness})
- **Primary Goal**: ${u.primaryGoal}
- **Daily Tasks**: ${u.dailyTasks.join(', ')}
- **Frustrations**: ${u.frustrations.join(', ')}
- **Quote**: "${u.quote}"
`).join('\n')}

### Jakob Nielsen's 10 Heuristics Evaluation
${data.userStory.nielsenHeuristicsEvaluation.map(h => `- **${h.heuristicNumber}. ${h.name}** [Status: ${h.status}]: ${h.evaluationNotes} -> Recommendation: ${h.recommendation}`).join('\n')}

---

## 05. Success Story
**Assigned AI Agent**: David Sterling (Principal Product Analytics & Usability Scientist Agent)
- **System Usability Scale (SUS) Score**: ${data.successStory.systemUsabilityScale.calculatedScore} / 100 (${data.successStory.systemUsabilityScale.ratingCategory})
- **Net Promoter Score (NPS) Target**: +${data.successStory.netPromoterScore.targetNps}
- **Key Financial Target**: ${data.successStory.financialAndMarketTargets.revenueOrRoiTarget}

### Key Performance Indicators (KPIs & KBIs)
${data.successStory.kpiKbiDashboard.map(k => `- **${k.metric}** (${k.category}): Target: ${k.targetValue} (Formula: ${k.formula}) - ${k.rationale}`).join('\n')}
`;
}
