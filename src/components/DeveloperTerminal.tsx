import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Cpu, CheckCircle2, RotateCcw } from 'lucide-react';
import { csFoundationsData, personalInfo } from '../data/portfolioData';

interface TerminalLine {
  id: string;
  type: 'cmd' | 'output' | 'system';
  content: string;
}

const QUICK_COMMANDS = ['help', 'whoami', 'skills', 'projects', 'solar', 'certs', 'contact'];

export const DeveloperTerminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      type: 'system',
      content: 'SK-CLI v2.0 — Interactive Developer Profile Terminal',
    },
    {
      id: 'init-2',
      type: 'output',
      content: "Type 'help' or click a command pill below to inspect Santhosh's engineering profile.",
    },
  ]);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const resolveCommand = (raw: string): string | null => {
    const cmd = raw.trim().toLowerCase();
    switch (cmd) {
      case 'help':
        return 'Available commands: whoami | skills | projects | solar | certs | contact | clear';
      case 'whoami':
        return `${personalInfo.name} — ${personalInfo.title} @ ${personalInfo.college} (${personalInfo.department}). Status: ${personalInfo.experienceStatus}.`;
      case 'skills':
        return 'Languages: Python, Java, SQL | Frontend: HTML5, CSS3, JS, React | Backend/DB: Node.js, MySQL | AI: Google Gemini API | Tools: VS Code, Git, GitHub.';
      case 'projects':
        return '1. MRS SOLAR (Flagship 10-module grid-tied platform)  2. Nourish Network (Surplus food allocation architecture)  3. AICTE Validation System (SIH compliance prototype).';
      case 'solar':
        return 'MRS SOLAR Architecture: 100% Grid-Tied system exporting clean power directly to the TNEB EB grid via bi-directional net metering. Strictly zero battery storage or battery backup.';
      case 'certs':
        return '13 verified Infosys Springboard certificates (Data Science, Deep Learning, NLP, GPT-3, Generative AI, Prompt Engineering, Computer Vision 101, RPA, Agile Scrum).';
      case 'contact':
        return `Email: ${personalInfo.email} | GitHub: ${personalInfo.githubReposUrl} | LinkedIn: ${personalInfo.linkedIn}`;
      case 'clear':
        return null;
      default:
        return `Command not recognized: '${raw.trim()}'. Type 'help' to see available commands.`;
    }
  };

  const runCommand = (rawCmd: string) => {
    if (!rawCmd.trim()) return;
    if (rawCmd.trim().toLowerCase() === 'clear') {
      setLines([
        {
          id: Date.now().toString(),
          type: 'system',
          content: "Terminal cleared. Type 'help' to see commands.",
        },
      ]);
      setInput('');
      return;
    }

    const response = resolveCommand(rawCmd);
    const ts = Date.now().toString();
    setLines((prev) => [
      ...prev,
      { id: `${ts}-cmd`, type: 'cmd', content: `santhosh@rit:~$ ${rawCmd.trim()}` },
      ...(response ? [{ id: `${ts}-out`, type: 'output' as const, content: response }] : []),
    ]);
    setInput('');
  };

  return (
    <section id="cs-foundations" className="py-20 lg:py-28 relative z-10 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Problem Solving &amp; CLI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            CS Foundations &amp; <span className="text-gradient-cyan">Developer Terminal</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Core computer science fundamentals practiced in coursework and projects, paired with an interactive CLI to explore my profile.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: CS Foundations Cards (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {csFoundationsData.map((topic) => (
              <div
                key={topic.title}
                className="glass-card rounded-3xl p-5 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 inline-block">
                    {topic.languageFocus}
                  </span>
                  <h3 className="text-base font-bold text-white">{topic.title}</h3>
                  <div className="space-y-1.5 text-xs text-slate-300">
                    {topic.concepts.map((concept) => (
                      <div key={concept} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{concept}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 pt-3 border-t border-slate-800/80 leading-relaxed">
                  {topic.application}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Interactive Terminal (6 cols) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 rounded-3xl bg-[#040711] border border-cyan-500/30 shadow-2xl overflow-hidden flex flex-col min-h-[380px]">
              {/* Terminal Top Bar */}
              <div className="px-4 py-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    santhosh@rit-portfolio
                  </span>
                </div>
                <button
                  onClick={() => runCommand('clear')}
                  title="Clear terminal"
                  className="p-1 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-900 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Output Area */}
              <div
                ref={outputRef}
                className="flex-1 p-4 sm:p-5 space-y-2.5 overflow-y-auto font-mono text-xs max-h-[300px]"
              >
                {lines.map((line) => (
                  <div
                    key={line.id}
                    className={
                      line.type === 'cmd'
                        ? 'text-cyan-300 font-semibold'
                        : line.type === 'system'
                        ? 'text-emerald-400'
                        : 'text-slate-300 leading-relaxed pl-2 border-l-2 border-slate-800'
                    }
                  >
                    {line.content}
                  </div>
                ))}
              </div>

              {/* Quick Chips */}
              <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-950/60 flex flex-wrap gap-1.5">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => runCommand(cmd)}
                    className="px-2 py-0.5 rounded-md bg-slate-900 hover:bg-cyan-950 border border-slate-800 hover:border-cyan-500/40 text-[11px] font-mono text-cyan-300 transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              {/* CLI Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(input);
                }}
                className="px-4 py-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2 font-mono text-xs"
              >
                <span className="text-emerald-400 shrink-0">santhosh@rit:~$</span>
                <input
                  type="text"
                  aria-label="Developer terminal command input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a command (e.g. help, solar, skills)..."
                  className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
