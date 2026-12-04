import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Layers, 
  CheckCircle2, 
  Zap, 
  ShieldCheck,
  Server,
  Database,
  Cpu,
  ExternalLink,
  TrendingDown,
  GitBranch
} from 'lucide-react';
import type { Project } from '../types/portfolio';
import { GitHubIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture'>('overview');
  const [hiddenImages, setHiddenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isMrsSolar = project.id === 'mrs-solar';
  const isNourish = project.id === 'nourish-network';
  const isAicte = project.id === 'aicte-validation';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-start sm:items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl glass-panel rounded-3xl border border-cyan-500/30 shadow-2xl p-6 sm:p-8 space-y-6 bg-[#060A17]/95 my-8 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Bar */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full ${
                project.flagship 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
              }`}>
                {project.category}
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                Status: {project.status}
              </span>
            </div>
            <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-400 font-medium mt-1">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector (Available for all Featured Projects) */}
        <div className="flex rounded-xl bg-slate-900/80 p-1 border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-2 rounded-lg transition-all ${
              activeTab === 'overview'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Modules &amp; Overview
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex-1 py-2 rounded-lg transition-all ${
              activeTab === 'architecture'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            System Architecture &amp; Case Study
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {!hiddenImages[project.id] && project.image && (
              <div className="rounded-2xl overflow-hidden border border-cyan-500/25 bg-slate-950">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  onError={() => setHiddenImages((prev) => ({ ...prev, [project.id]: true }))}
                  className="w-full max-h-64 object-cover object-top"
                />
              </div>
            )}
            
            {/* Critical Grid-Tied Architecture Callout */}
            {project.gridTiedRequirement && (
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider font-mono">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Crucial Grid-Tied System Architecture</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                  {project.gridTiedRequirement}
                </p>
                <div className="pt-1 flex items-center gap-2 text-[11px] font-mono text-amber-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Clean electricity sent straight to TNEB EB Grid • Strictly 0% battery storage required</span>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                System Overview &amp; Context
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Modules Breakdown (for MRS SOLAR) */}
            {project.modules && project.modules.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    <span>Planned &amp; Developed Platform Modules (10 Modules)</span>
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">Multi-Role Architecture</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {project.modules.map((module, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-2 hover:border-cyan-500/30 transition-colors"
                    >
                      <span className="w-5 h-5 rounded-md bg-cyan-950 text-cyan-400 text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        {i + 1}
                      </span>
                      <span className="text-slate-300 leading-snug">{module}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                Key Engineering Features &amp; Implementations
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {project.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2A: SYSTEM ARCHITECTURE & CASE STUDY (MRS SOLAR) */}
        {activeTab === 'architecture' && isMrsSolar && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Server className="w-4 h-4" />
                <span>Enterprise Multi-Tier System Topology</span>
              </h4>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/20 space-y-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span className="font-bold text-white">Client Tier (React + TypeScript + Tailwind)</span>
                  </div>
                  <span className="text-[10px] text-cyan-300">Customer • Manager • Worker • Owner Portals</span>
                </div>

                <div className="text-center text-slate-500 -my-1">↓ REST APIs &amp; JWT Bearer Auth</div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="font-bold text-white">Application API Tier (Node.js Service Layer)</span>
                  </div>
                  <span className="text-[10px] text-blue-300">RBAC Gate • CRM Tickets • Solar kWh Logging</span>
                </div>

                <div className="text-center text-slate-500 -my-1">↓ Asynchronous Integration</div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <div>
                      <p className="font-bold text-slate-200">Google Gemini API</p>
                      <p className="text-[10px] text-slate-400">Contextual Solar Chatbot</p>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <Database className="w-4 h-4 text-teal-400" />
                    <div>
                      <p className="font-bold text-slate-200">MySQL Relational DB</p>
                      <p className="text-[10px] text-slate-400">Customer Ledgers &amp; Readings</p>
                    </div>
                  </div>
                </div>

                <div className="text-center text-slate-500 -my-1">↓ Electrical Metering Stream</div>

                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold text-emerald-300">TNEB Bi-Directional Net-Meter Export</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold">100% Grid-Tied (No Batteries)</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <h4 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingDown className="w-4 h-4" />
                <span>Engineering Case Study: Why Zero Battery Storage?</span>
              </h4>
              <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                <p>
                  <strong>1. Upfront Capital Reduction:</strong> Eliminating chemical battery banks reduces overall rooftop solar installation costs by <strong>40% to 50%</strong>, widening access for residential homeowners.
                </p>
                <p>
                  <strong>2. Zero Chemical Degradation:</strong> Photovoltaic panels offer a 25-year lifespan, whereas batteries degrade within 4–6 years. Bypassing storage removes recurring battery replacement costs.
                </p>
                <p>
                  <strong>3. TNEB Net-Metering Economics:</strong> Surplus daytime electricity feeds directly into the Tamil Nadu Electricity Board (TNEB) grid, earning net-metered credits against evening grid draws.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2B: SYSTEM ARCHITECTURE (NOURISH NETWORK) */}
        {activeTab === 'architecture' && isNourish && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <GitBranch className="w-4 h-4" />
                <span>Event-Driven Food Redistribution Architecture</span>
              </h4>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/20 space-y-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <span className="font-bold text-white">1. Producer Intake (Farmers &amp; Restaurants)</span>
                  <span className="text-[10px] text-cyan-300">Quantity • Food Category • Shelf-Life Window</span>
                </div>
                <div className="text-center text-slate-500 -my-1">↓ Priority &amp; Perishability Scoring</div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <span className="font-bold text-white">2. Matching &amp; Allocation Engine (Node.js)</span>
                  <span className="text-[10px] text-blue-300">Geo-Proximity • Capacity Balancing • Fairness</span>
                </div>
                <div className="text-center text-slate-500 -my-1">↓ Verified Organization Routing</div>
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between gap-2">
                  <span className="font-bold text-emerald-300">3. Verified NGO Pickup &amp; Confirmation</span>
                  <span className="text-[10px] text-emerald-400">Sanitation Check • Distribution Receipt</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs text-slate-300 leading-relaxed">
              <h4 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                Design Tradeoffs &amp; Problem Focus
              </h4>
              <p>{project.architectureOverview}</p>
              <p>
                Prioritizing batches with shorter expiry windows first prevents spoilage while institutional verification ensures donations route only to registered relief partners.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2C: SYSTEM ARCHITECTURE (AICTE VALIDATION) */}
        {activeTab === 'architecture' && isAicte && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Server className="w-4 h-4" />
                <span>Human-in-the-Loop Compliance Scrutiny Pipeline</span>
              </h4>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/20 space-y-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <span className="font-bold text-white">1. Dossier Ingestion &amp; Signature Verification</span>
                  <span className="text-[10px] text-cyan-300">SHA-256 Digest • Document Extraction</span>
                </div>
                <div className="text-center text-slate-500 -my-1">↓ Cross-Document Consistency Checks</div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <span className="font-bold text-white">2. Rules Engine &amp; Anomaly Detection</span>
                  <span className="text-[10px] text-blue-300">Faculty Ratio • Land/Infra Thresholds</span>
                </div>
                <div className="text-center text-slate-500 -my-1">↓ Evidence-Linked Findings</div>
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between gap-2">
                  <span className="font-bold text-emerald-300">3. Reviewer Governance Queue (RBAC)</span>
                  <span className="text-[10px] text-emerald-400">Clause Citations • Audit Log</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs text-slate-300 leading-relaxed">
              <h4 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                Architectural Principle
              </h4>
              <p>{project.architectureOverview}</p>
              <p>
                Separating deterministic norm evaluation from AI-assisted extraction guarantees reviewers inspect concrete clause evidence rather than relying on an opaque score.
              </p>
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Technologies &amp; Frameworks
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1 rounded-xl bg-slate-900 border border-cyan-500/20 text-cyan-300 font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer Links */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Honest Project Scope: Specifications reflect genuine technical design.</span>
          </div>

          <div className="flex items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-cyan-300 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>View GitHub</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>,
    document.body
  );
};
