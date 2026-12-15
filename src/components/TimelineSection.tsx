import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Award, Code2, GraduationCap } from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

type TimelineFilter = 'All' | 'Education' | 'Certifications' | 'Projects';

interface TimelineEntry {
  id: string;
  category: Exclude<TimelineFilter, 'All'>;
  phase: string;
  title: string;
  subtitle: string;
  details: string;
  highlight?: string;
}

const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'puc',
    category: 'Education',
    phase: 'Pre-University Foundation',
    title: 'Pre-University Course (PUC)',
    subtitle: 'STG Pre University College',
    details:
      'Built strong analytical and quantitative fundamentals across mathematics and core sciences.',
    highlight: 'Aggregate Percentage: 94%',
  },
  {
    id: 'btech-start',
    category: 'Education',
    phase: 'Expected Graduation: 2029',
    title: 'B.Tech — Computer Science & Engineering (AI & ML)',
    subtitle: 'REVA University',
    details:
      'Pursuing undergraduate specialization in Artificial Intelligence and Machine Learning with consistent academic performance across semesters.',
    highlight: 'Sem 1 SGPA: 9.45 · Sem 2 SGPA: 9.29',
  },
  {
    id: 'ibm-certs',
    category: 'Certifications',
    phase: 'IBM Verified Coursework',
    title: 'IBM Data Science & Python Certifications',
    subtitle: 'IBM',
    details:
      'Completed Data Analysis with Python and Python for Data Science, focusing on NumPy, Pandas, data cleaning, and exploratory statistical workflows.',
    highlight: 'Data Analysis with Python · Python for Data Science',
  },
  {
    id: 'udemy-cert',
    category: 'Certifications',
    phase: 'Algorithmic Foundations',
    title: 'Complete Data Structures and Algorithms Course in Python',
    subtitle: 'Udemy',
    details:
      'Strengthened algorithmic problem solving, graph traversal, trees, sorting, recursion, and time-complexity analysis in Python.',
    highlight: 'DSA in Python Completed',
  },
  {
    id: 'proj-safedose',
    category: 'Projects',
    phase: 'AI & Accessibility Build',
    title: 'SafeDose AI',
    subtitle: 'OCR · NLP · Voice Assistance',
    details:
      'Built an AI-assisted medicine and prescription guidance platform to make dosage instructions clear and accessible for elderly users and regional-language speakers.',
  },
  {
    id: 'proj-signspeak',
    category: 'Projects',
    phase: 'Computer Vision & Mobile Build',
    title: 'Sign Speak',
    subtitle: 'Flutter · Dart · Firebase · TensorFlow Lite · MediaPipe',
    details:
      'Developed a sign language recognition application that tracks hand gestures and converts them into understandable text and audible speech.',
  },
  {
    id: 'proj-reva',
    category: 'Projects',
    phase: 'Collaborative Team Project',
    title: 'REVA Verse — Campus Navigation System',
    subtitle: 'Dijkstra Shortest-Path · Haversine Formula · Campus Network Graph',
    details:
      'Participated in the REVA Verse team project, contributing campus network data, structured data models/types, Haversine distance calculation utilities, and campus map-related components.',
  },
  {
    id: 'proj-web',
    category: 'Projects',
    phase: 'Web & Community Concepts',
    title: 'Farmer Connect & PKL Ticket Booking',
    subtitle: 'HTML · CSS · JavaScript · Responsive UI',
    details:
      'Created Farmer Connect to present practical agricultural guidance and built the PKL Ticket Booking web application for interactive match and stadium pass selection.',
  },
];

const FILTERS: TimelineFilter[] = ['All', 'Education', 'Certifications', 'Projects'];

export function TimelineSection() {
  const [filter, setFilter] = useState<TimelineFilter>('All');
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 35%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const visibleEntries =
    filter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.category === filter);

  return (
    <section
      id="timeline"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 border-t border-white/6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#A78BFA] uppercase mb-3">
              Personal Journey
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Development Timeline
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter development timeline"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0C0D12] border border-white/10"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(item);
                    playClickSound();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Scroll-Animated Vertical Timeline */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10 space-y-6">
          {/* Base Track */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-white/10"
          />
          {/* Scroll-Driven Glowing Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#8B5CF6] via-[#00E5FF] to-[#60A5FA] shadow-[0_0_16px_rgba(0,229,255,0.6)]"
          />

          {visibleEntries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative"
            >
              {/* Node Marker */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[34px] top-6 w-4 h-4 rounded-full bg-[#050507] border-2 border-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.65)]"
              />

              <div className="rounded-2xl bg-gradient-to-br from-[#0A0E1B] to-[#070912] border border-white/10 hover:border-[#8B5CF6]/55 p-5 sm:p-6 transition-colors duration-200">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-mono text-[#00E5FF] font-medium">
                    {entry.category === 'Education' ? (
                      <GraduationCap className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                    ) : entry.category === 'Certifications' ? (
                      <Award className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                    ) : (
                      <Code2 className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
                    )}
                    <span>{entry.category}</span>
                  </span>
                  <span className="text-zinc-400">{entry.phase}</span>
                </div>

                <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold text-white">
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#A78BFA]">
                  {entry.subtitle}
                </p>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  {entry.details}
                </p>
                {entry.highlight && (
                  <p className="mt-3 pt-3 border-t border-white/8 font-mono-tabular text-xs font-semibold text-zinc-200">
                    {entry.highlight}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
