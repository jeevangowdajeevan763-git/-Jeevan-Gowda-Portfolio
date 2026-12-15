import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectItem,
} from '../data/portfolioData';
import { playClickSound, playTerminalSound } from '../utils/soundEffects';

interface TerminalLine {
  id: number;
  type: 'command' | 'output' | 'error';
  text: string;
}

interface DeveloperTerminalProps {
  onSelectProject: (project: ProjectItem) => void;
}

const QUICK_COMMANDS = [
  'help',
  'about',
  'skills',
  'c',
  'projects',
  'education',
  'certificates',
  'reva',
  'safedose',
  'signspeak',
  'contact',
  'clear',
];

export function DeveloperTerminal({ onSelectProject }: DeveloperTerminalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [typingLineId, setTypingLineId] = useState<number | null>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'output',
      text: 'Jeevan Gowda Portfolio Terminal — Type "help" or tap a command below to inspect details.',
    },
  ]);

  const outputRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        window.clearInterval(typingTimerRef.current);
      }
    };
  }, []);

  const startTypingAnimation = (lineId: number, fullText: string) => {
    if (typingTimerRef.current) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || fullText.length === 0) {
      setTypingLineId(null);
      setTypedLength(0);
      return;
    }

    setTypingLineId(lineId);
    setTypedLength(0);
    const step = Math.max(3, Math.ceil(fullText.length / 42));
    let current = 0;

    typingTimerRef.current = window.setInterval(() => {
      current = Math.min(fullText.length, current + step);
      setTypedLength(current);
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
      if (current >= fullText.length) {
        if (typingTimerRef.current) {
          window.clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
        setTypingLineId(null);
      }
    }, 18);
  };

  const appendLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    const withIds = entries.map((entry) => ({ ...entry, id: nextId.current++ }));
    setLines((prev) => [...prev, ...withIds]);
    const lastOutput = [...withIds].reverse().find((l) => l.type !== 'command');
    if (lastOutput) {
      startTypingAnimation(lastOutput.id, lastOutput.text);
    }
    window.setTimeout(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    }, 20);
  };

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    playTerminalSound();
    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      if (typingTimerRef.current) {
        window.clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
      setTypingLineId(null);
      setLines([
        {
          id: nextId.current++,
          type: 'output',
          text: 'Terminal cleared. Type "help" to view available commands.',
        },
      ]);
      return;
    }

    const output: Omit<TerminalLine, 'id'>[] = [
      { type: 'command', text: `jeevan@portfolio:~$ ${cmd}` },
    ];

    switch (cmd) {
      case 'help':
        output.push({
          type: 'output',
          text: [
            'Available commands:',
            '  help         — List supported commands',
            '  about        — Background, tagline & academic snapshot',
            '  skills       — Programming Languages, Web, Database & Tools, AI/ML',
            '  c            — Details on C Programming',
            '  projects     — Overview of all 5 featured builds',
            '  education    — REVA University & STG Pre University College',
            '  certificates — IBM & Udemy verified credentials',
            '  reva         — REVA Verse campus navigation & team contribution',
            '  safedose     — SafeDose AI OCR & voice medicine guidance',
            '  signspeak    — Sign Speak gesture-to-speech application',
            '  contact      — Email, phone, GitHub & LinkedIn links',
            '  clear        — Clear terminal output',
          ].join('\n'),
        });
        break;

      case 'about':
        output.push({
          type: 'output',
          text: [
            `${PROFILE.name} — ${PROFILE.tagline}`,
            PROFILE.heroRoles.join(' | '),
            '',
            ...PROFILE.aboutParagraphs,
          ].join('\n'),
        });
        break;

      case 'skills': {
        const groups = [
          'Programming Languages',
          'Web',
          'Database & Tools',
          'Additional Interests',
        ] as const;
        const formatted = groups.map((g) => {
          const items = SKILLS.filter((s) => s.category === g)
            .map((s) => s.name)
            .join(', ');
          return `  ${g}: ${items}`;
        });
        output.push({
          type: 'output',
          text: ['Technical Skills & Focus:', ...formatted].join('\n'),
        });
        break;
      }

      case 'c':
        output.push({
          type: 'output',
          text: "C Programming — One of Jeevan's programming languages.",
        });
        break;

      case 'education':
        output.push({
          type: 'output',
          text: EDUCATION.map(
            (e) =>
              `${e.degree}\n  ${e.institution} · ${e.period}\n  ${e.highlights
                .map((h) => `${h.label}: ${h.value}`)
                .join(' · ')}`
          ).join('\n\n'),
        });
        break;

      case 'certificates':
        output.push({
          type: 'output',
          text: [
            `Verified Certifications (${CERTIFICATIONS.length}):`,
            ...CERTIFICATIONS.map((c) => `  • ${c.title} — ${c.issuer}\n    Focus: ${c.focus}`),
          ].join('\n'),
        });
        break;

      case 'projects':
        output.push({
          type: 'output',
          text: PROJECTS.map(
            (p) =>
              `[${p.number}] ${p.title}${p.isTeamProject ? ' (Team Project)' : ''} — ${p.description}\n    Stack: ${p.technologies.join(', ')}`
          ).join('\n\n'),
        });
        break;

      case 'reva': {
        const reva = PROJECTS.find((p) => p.id === 'reva-verse');
        if (reva) {
          output.push({
            type: 'output',
            text: [
              `${reva.title} — ${reva.tagline} (Team Project)`,
              reva.description,
              '',
              'My Contributions:',
              ...(reva.contributions || []).map((c) => `  • ${c}`),
              '',
              `Stack: ${reva.technologies.join(', ')}`,
            ].join('\n'),
          });
        }
        break;
      }

      case 'safedose': {
        const sd = PROJECTS.find((p) => p.id === 'safedose-ai');
        if (sd) {
          output.push({
            type: 'output',
            text: [
              `${sd.title} — ${sd.tagline}`,
              sd.description,
              `Purpose: ${sd.purpose}`,
              `Stack: ${sd.technologies.join(', ')}`,
            ].join('\n'),
          });
        }
        break;
      }

      case 'signspeak': {
        const ss = PROJECTS.find((p) => p.id === 'sign-speak');
        if (ss) {
          output.push({
            type: 'output',
            text: [
              `${ss.title} — ${ss.tagline}`,
              ss.description,
              `Purpose: ${ss.purpose}`,
              `Stack: ${ss.technologies.join(', ')}`,
            ].join('\n'),
          });
        }
        break;
      }

      case 'contact':
        output.push({
          type: 'output',
          text: [
            `Email:    ${PROFILE.contact.email}`,
            `Phone:    ${PROFILE.contact.phone}`,
            `GitHub:   ${PROFILE.contact.github}`,
            `LinkedIn: ${PROFILE.contact.linkedin}`,
          ].join('\n'),
        });
        break;

      default:
        output.push({
          type: 'error',
          text: `Command not found: "${cmd}". Type "help" to list valid commands.`,
        });
    }

    appendLines(output);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = historyIdx - 1;
      if (next < 0) {
        setHistoryIdx(-1);
        setInput('');
      } else if (history[next] !== undefined) {
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  const revaProject = PROJECTS.find((p) => p.id === 'reva-verse');
  const safeDoseProject = PROJECTS.find((p) => p.id === 'safedose-ai');
  const signSpeakProject = PROJECTS.find((p) => p.id === 'sign-speak');

  return (
    <section
      id="terminal"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 border-t border-white/6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#00E5FF] uppercase mb-3">
              Interactive Console
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Developer Terminal
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Query Jeevan&apos;s education, certifications, skills, and projects via command line or tap any preset command below.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#070A14] border border-white/12 shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden"
        >
          {/* Console Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#0A0E1B]">
            <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-300">
              <Terminal className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
              <span>jeevan@portfolio: ~</span>
              <span
                aria-hidden="true"
                className="inline-block w-2 h-3.5 bg-[#00E5FF] animate-pulse"
              />
            </div>

            {/* Quick Project Launchers */}
            <div className="flex flex-wrap items-center gap-2">
              {safeDoseProject && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onSelectProject(safeDoseProject);
                  }}
                  className="text-xs text-zinc-400 hover:text-[#00E5FF] transition-colors whitespace-nowrap"
                >
                  Open SafeDose AI
                </button>
              )}
              <span aria-hidden="true" className="text-zinc-700">
                ·
              </span>
              {revaProject && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onSelectProject(revaProject);
                  }}
                  className="text-xs text-zinc-400 hover:text-[#A78BFA] transition-colors whitespace-nowrap"
                >
                  Open REVA Verse
                </button>
              )}
              <span aria-hidden="true" className="text-zinc-700">
                ·
              </span>
              {signSpeakProject && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onSelectProject(signSpeakProject);
                  }}
                  className="text-xs text-zinc-400 hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  Open Sign Speak
                </button>
              )}
            </div>
          </div>

          {/* Quick Command Buttons */}
          <div className="px-5 py-3 border-b border-white/8 bg-[#050811] flex flex-wrap items-center gap-1.5">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="px-2.5 py-1 rounded-md bg-[#0E1324] hover:bg-[#171E36] border border-white/10 hover:border-[#00E5FF]/50 font-mono text-xs text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Output Area */}
          <div
            ref={outputRef}
            className="p-5 sm:p-6 h-[310px] overflow-y-auto font-mono text-xs sm:text-sm space-y-3 bg-[#04060D]"
            aria-live="polite"
          >
            {lines.map((line) => {
              const isTyping = line.id === typingLineId;
              const displayed = isTyping ? line.text.slice(0, typedLength) : line.text;
              return (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words leading-relaxed font-mono ${
                    line.type === 'command'
                      ? 'text-[#00E5FF] font-semibold'
                      : line.type === 'error'
                      ? 'text-red-400'
                      : 'text-zinc-300'
                  }`}
                >
                  {displayed}
                  {isTyping && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-[#00E5FF]"
                    />
                  )}
                </pre>
              );
            })}
          </div>

          {/* Command Prompt Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 px-5 py-3.5 border-t border-white/10 bg-[#090A0F]"
          >
            <label
              htmlFor="dev-terminal-input"
              className="font-mono text-xs sm:text-sm text-[#8B5CF6] shrink-0"
            >
              jeevan@portfolio:~$
            </label>
            <input
              id="dev-terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g., help, education, certificates, reva)..."
              autoComplete="off"
              spellCheck={false}
              className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm font-mono text-white placeholder:text-zinc-600 focus:outline-none"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold text-xs hover:brightness-110 transition-all whitespace-nowrap shrink-0"
            >
              Run
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
