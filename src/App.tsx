import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { DeveloperTerminal } from './components/DeveloperTerminal';
import { Projects } from './components/Projects';
import { EngineeringInsights } from './components/EngineeringInsights';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Hackathons } from './components/Hackathons';
import { ExploringOpportunities } from './components/ExploringOpportunities';
import { GitHubSection } from './components/GitHubSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';
import { Reveal } from './components/Reveal';
import { personalInfo } from './data/portfolioData';

const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);
const PhotoUploadModal = lazy(() =>
  import('./components/PhotoUploadModal').then((m) => ({ default: m.PhotoUploadModal }))
);
const RecruiterModal = lazy(() =>
  import('./components/RecruiterModal').then((m) => ({ default: m.RecruiterModal }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const AIAssistantWidget = lazy(() =>
  import('./components/AIAssistantWidget').then((m) => ({ default: m.AIAssistantWidget }))
);

const VALID_ROOT_PATHS = new Set(['/', '', '/index.html', '/portfolio', '/portfolio/', '/portfolio/index.html']);

export const AppContent: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [isRecruiterOpen, setIsRecruiterOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string>('');
  const [is404, setIs404] = useState<boolean>(() => {
    const path = window.location.pathname;
    return !VALID_ROOT_PATHS.has(path) || window.location.hash === '#404';
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // Global keyboard shortcut for Command Palette (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (is404) {
    return (
      <NotFound
        onBackToHome={() => {
          window.history.replaceState({}, '', './');
          setIs404(false);
        }}
      />
    );
  }

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-cyan-400 focus:text-slate-950 focus:font-bold focus:text-xs"
      >
        Skip to main content
      </a>

      {/* Custom Preloader / Loading Transition */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#060A17] transition-opacity duration-500">
          <div className="text-center space-y-4">
            <div className="relative w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-600 p-[2px] shadow-2xl shadow-cyan-500/30 animate-pulse">
              <div className="w-full h-full bg-[#060A17] rounded-[14px] flex items-center justify-center">
                <span className="font-extrabold text-2xl bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent font-mono">
                  {personalInfo.initials}
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-white tracking-wide">
                SANTHOSH KUMAR R.
              </p>
              <p className="text-xs text-cyan-400 font-mono">
                Aspiring AI &amp; Data Science Engineer
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Background Canvas */}
      <BackgroundCanvas />

      {/* Main Content Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenRecruiter={() => setIsRecruiterOpen(true)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Hero & Page Sections */}
        <main id="main-content" className="flex-1">
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenPhotoModal={() => setIsPhotoModalOpen(true)}
            customPhotoUrl={customPhotoUrl}
          />

          <Reveal>
            <About />
          </Reveal>

          <Reveal>
            <Skills />
          </Reveal>

          <Reveal>
            <DeveloperTerminal />
          </Reveal>

          <Reveal>
            <Projects />
          </Reveal>

          <Reveal>
            <EngineeringInsights />
          </Reveal>

          <Reveal>
            <Education />
          </Reveal>

          <Reveal>
            <Certifications />
          </Reveal>

          <Reveal>
            <Hackathons />
          </Reveal>

          <Reveal>
            <ExploringOpportunities />
          </Reveal>

          <Reveal>
            <GitHubSection />
          </Reveal>

          <Reveal>
            <Contact />
          </Reveal>
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Interactive Modals (Lazy-loaded for faster initial bundle) */}
      <Suspense fallback={null}>
        {isResumeOpen && (
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}

        {isPhotoModalOpen && (
          <PhotoUploadModal
            isOpen={isPhotoModalOpen}
            onClose={() => setIsPhotoModalOpen(false)}
            onPhotoSelected={(url) => setCustomPhotoUrl(url)}
            currentPhotoUrl={customPhotoUrl}
          />
        )}

        {isRecruiterOpen && (
          <RecruiterModal
            isOpen={isRecruiterOpen}
            onClose={() => setIsRecruiterOpen(false)}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenProjects={() => {
              const el = document.getElementById('projects');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        )}

        {isCommandPaletteOpen && (
          <CommandPalette
            isOpen={isCommandPaletteOpen}
            onClose={() => setIsCommandPaletteOpen(false)}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenRecruiter={() => setIsRecruiterOpen(true)}
          />
        )}

        {/* Floating Ask Santhosh AI Assistant */}
        <AIAssistantWidget
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenRecruiter={() => setIsRecruiterOpen(true)}
        />
      </Suspense>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
