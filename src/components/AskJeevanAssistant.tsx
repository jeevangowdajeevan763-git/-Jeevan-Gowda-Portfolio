import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, Send, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectItem,
} from '../data/portfolioData';
import { playClickSound } from '../utils/soundEffects';

interface AskJeevanAssistantProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface ChatMessage {
  id: number;
  sender: 'assistant' | 'user';
  text: string;
  actionLabel?: string;
  actionHandler?: () => void;
}

const SUGGESTED_QUESTIONS = [
  'Who is Jeevan?',
  'What technologies does he know?',
  'What projects has he built?',
  'What is REVA Verse?',
  'What is SignSpeak?',
  'What is SafeDose AI?',
  'What are his certifications?',
  'How can I contact him?',
];

export function AskJeevanAssistant({ onSelectProject }: AskJeevanAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const nextId = useRef(2);
  const listRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'assistant',
      text: `Hi! I'm the Ask Jeevan portfolio guide. Ask a question or tap any topic below to explore ${PROFILE.name}'s verified skills, education, certifications, and projects.`,
    },
  ]);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const scrollToSection = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const resolveAnswer = (
    rawQuery: string
  ): { text: string; actionLabel?: string; actionHandler?: () => void } => {
    const q = rawQuery.trim().toLowerCase();

    if (
      q.includes('who is') ||
      q.includes('about') ||
      q.includes('background') ||
      q.includes('student')
    ) {
      return {
        text: `${PROFILE.name} is a ${PROFILE.heroRoles[0]} at ${EDUCATION[0].institution} (${EDUCATION[0].period}) with a Semester 1 SGPA of 9.45, Semester 2 SGPA of 9.29, and 94% in Pre-University studies at STG Pre University College.`,
        actionLabel: 'View About Section',
        actionHandler: () => scrollToSection('about'),
      };
    }

    if (/\bc\b/.test(q) || q.includes('c programming') || q.includes('c language')) {
      const cSkill = SKILLS.find((s) => s.iconKey === 'c');
      return {
        text: `C Programming — One of Jeevan's programming languages. ${cSkill?.details || ''}`,
        actionLabel: 'View Programming Languages',
        actionHandler: () => scrollToSection('skills'),
      };
    }

    if (
      q.includes('technolog') ||
      q.includes('skill') ||
      q.includes('stack') ||
      q.includes('language')
    ) {
      const prog = SKILLS.filter((s) => s.category === 'Programming Languages')
        .map((s) => s.name)
        .join(', ');
      const web = SKILLS.filter((s) => s.category === 'Web')
        .map((s) => s.name)
        .join(', ');
      const tools = SKILLS.filter((s) => s.category === 'Database & Tools')
        .map((s) => s.name)
        .join(', ');
      const focus = SKILLS.filter((s) => s.category === 'Additional Interests')
        .map((s) => s.name)
        .join(', ');
      return {
        text: `Core stack — Programming Languages: ${prog}. Web: ${web}. Database & Tools: ${tools}. Focus areas: ${focus} (plus Flutter, Dart, MediaPipe, and TensorFlow Lite in mobile projects).`,
        actionLabel: 'Explore Skill Galaxy',
        actionHandler: () => scrollToSection('skills'),
      };
    }

    if (q.includes('reva')) {
      const reva = PROJECTS.find((p) => p.id === 'reva-verse');
      return {
        text: `REVA Verse is a collaborative university campus navigation system built with campus network graph data, Haversine distance utilities, and Dijkstra's shortest-path algorithm. Jeevan worked on the campus network data, structured data models/types, Haversine distance utilities, and map components.`,
        actionLabel: reva ? 'Open REVA Verse Details' : undefined,
        actionHandler: reva
          ? () => {
              setOpen(false);
              onSelectProject(reva);
            }
          : undefined,
      };
    }

    if (q.includes('sign') || q.includes('gesture')) {
      const signSpeak = PROJECTS.find((p) => p.id === 'sign-speak');
      return {
        text: `Sign Speak is a sign language recognition application built with Flutter, Dart, Firebase, TensorFlow Lite, and MediaPipe to detect hand gestures and convert them into readable text and spoken audio.`,
        actionLabel: signSpeak ? 'Open Sign Speak Details' : undefined,
        actionHandler: signSpeak
          ? () => {
              setOpen(false);
              onSelectProject(signSpeak);
            }
          : undefined,
      };
    }

    if (q.includes('safedose') || q.includes('medicine') || q.includes('ocr')) {
      const safeDose = PROJECTS.find((p) => p.id === 'safedose-ai');
      return {
        text: `SafeDose AI is an AI-assisted medicine and prescription guidance platform using OCR, NLP, and voice assistance to make dosage guidance accessible for elderly users and regional-language speakers.`,
        actionLabel: safeDose ? 'Open SafeDose AI Details' : undefined,
        actionHandler: safeDose
          ? () => {
              setOpen(false);
              onSelectProject(safeDose);
            }
          : undefined,
      };
    }

    if (q.includes('farmer')) {
      const farmer = PROJECTS.find((p) => p.id === 'farmer-connect');
      return {
        text: `Farmer Connect is an agriculture-focused information and support concept organizing crop guidance and practical resources cleanly for farming communities.`,
        actionLabel: farmer ? 'Open Farmer Connect' : undefined,
        actionHandler: farmer
          ? () => {
              setOpen(false);
              onSelectProject(farmer);
            }
          : undefined,
      };
    }

    if (q.includes('pkl') || q.includes('ticket')) {
      const pkl = PROJECTS.find((p) => p.id === 'pkl-ticket-booking');
      return {
        text: `PKL Ticket Booking is a responsive web application built with HTML, CSS, and JavaScript for browsing match fixtures, comparing stadium seating tiers, and reserving match passes.`,
        actionLabel: pkl ? 'Open PKL Ticket Booking' : undefined,
        actionHandler: pkl
          ? () => {
              setOpen(false);
              onSelectProject(pkl);
            }
          : undefined,
      };
    }

    if (q.includes('project') || q.includes('built') || q.includes('work')) {
      return {
        text: `Jeevan has built 5 featured projects: 01. SafeDose AI (OCR + voice medicine guidance), 02. Sign Speak (Flutter + MediaPipe gesture-to-speech), 03. REVA Verse (team campus navigation with Dijkstra & Haversine), 04. Farmer Connect (AgriTech concept), and 05. PKL Ticket Booking (web app).`,
        actionLabel: 'Browse All Projects',
        actionHandler: () => scrollToSection('projects'),
      };
    }

    if (q.includes('certif') || q.includes('ibm') || q.includes('udemy') || q.includes('education')) {
      return {
        text: `Certifications (${CERTIFICATIONS.length}): ${CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(' · ')}. Education: ${EDUCATION[0].degree} at ${EDUCATION[0].institution} (Sem 1 SGPA 9.45, Sem 2 SGPA 9.29) and STG PUC (94%).`,
        actionLabel: 'View Education & Certs',
        actionHandler: () => scrollToSection('education'),
      };
    }

    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('phone') ||
      q.includes('reach') ||
      q.includes('github') ||
      q.includes('linkedin')
    ) {
      return {
        text: `Email: ${PROFILE.contact.email} · Phone: ${PROFILE.contact.phone} · GitHub and LinkedIn links are also available in the Contact section below.`,
        actionLabel: 'Go to Contact Section',
        actionHandler: () => scrollToSection('contact'),
      };
    }

    return {
      text: `I answer questions directly from Jeevan's verified portfolio data. Try asking about his background, technologies, SafeDose AI, Sign Speak, REVA Verse, certifications, or contact details.`,
    };
  };

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    playClickSound();
    const answer = resolveAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, sender: 'user', text: trimmed },
      {
        id: nextId.current++,
        sender: 'assistant',
        text: answer.text,
        actionLabel: answer.actionLabel,
        actionHandler: answer.actionHandler,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    askQuestion(input);
    setInput('');
  };

  return (
    <>
      {/* Floating ASK JEEVAN Launcher Button */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          playClickSound();
        }}
        aria-expanded={open}
        aria-label="Open Ask Jeevan portfolio assistant"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold text-xs shadow-[0_12px_36px_rgba(0,229,255,0.28)] hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MessageSquare className="w-4 h-4" aria-hidden="true" />
        <span>ASK JEEVAN</span>
      </button>

      {/* Expandable Assistant Drawer */}
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Ask Jeevan Portfolio Assistant"
          className="fixed bottom-16 right-4 sm:bottom-20 sm:right-5 z-50 w-[calc(100vw-2rem)] max-w-md rounded-2xl bg-[#090A0F] border border-[#8B5CF6]/45 shadow-[0_24px_80px_rgba(0,0,0,0.88)] overflow-hidden flex flex-col max-h-[74vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-white/10 bg-[#0C0E16]">
            <div>
              <h3 className="font-display text-sm font-bold text-white">ASK JEEVAN</h3>
              <p className="text-[11px] text-zinc-400">
                Predefined Q&amp;A powered by verified portfolio data
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Ask Jeevan assistant"
              className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Suggested Prompt Chips */}
          <div className="px-4 py-2.5 border-b border-white/8 bg-[#07080C] flex items-center gap-1.5 overflow-x-auto">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askQuestion(q)}
                className="px-2.5 py-1 rounded-lg bg-[#12141E] hover:bg-[#191D2C] border border-white/10 hover:border-[#00E5FF]/50 text-[11px] text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Conversation History */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#06070B]"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#8B5CF6]/22 border border-[#8B5CF6]/45 text-white'
                      : 'bg-[#0E1018] border border-white/10 text-zinc-200'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.actionLabel && msg.actionHandler && (
                    <button
                      type="button"
                      onClick={msg.actionHandler}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00E5FF] hover:text-white transition-colors"
                    >
                      <span>{msg.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Query Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3.5 py-3 border-t border-white/10 bg-[#090A0F]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, or contact..."
              aria-label="Ask a question about Jeevan Gowda"
              className="flex-1 min-w-0 bg-[#06070B] border border-white/10 focus:border-[#00E5FF] rounded-lg px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="w-9 h-9 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 flex items-center justify-center hover:brightness-110 transition-all shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </motion.aside>
      )}
    </>
  );
}
