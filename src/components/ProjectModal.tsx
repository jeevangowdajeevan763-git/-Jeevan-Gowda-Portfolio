import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Code2, Layers, Users, Volume2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const REVA_ROUTES: Record<
  string,
  { path: string[]; distance: string; steps: string[] }
> = {
  'Main Gate->Library': {
    path: ['Main Gate', 'Academic Block A', 'Central Plaza', 'Central Library'],
    distance: '340 m',
    steps: [
      'Start at REVA Main Entrance Gate (13.1168° N, 77.6346° E)',
      'Head north along Academic Block A walkway (120 m)',
      'Cross Central Plaza junction toward Science Block (110 m)',
      'Arrive at Central Library entrance (110 m)',
    ],
  },
  'Main Gate->Auditorium': {
    path: ['Main Gate', 'Academic Block A', 'Food Court', 'REVA Auditorium'],
    distance: '485 m',
    steps: [
      'Start at REVA Main Entrance Gate',
      'Proceed past Academic Block A east wing (150 m)',
      'Turn right at Student Food Court node (185 m)',
      'Arrive at REVA Auditorium plaza (150 m)',
    ],
  },
  'Library->Engineering Block': {
    path: ['Central Library', 'Central Plaza', 'CS & AI Wing', 'Engineering Block'],
    distance: '260 m',
    steps: [
      'Exit Central Library south corridor',
      'Pass Central Plaza node (95 m)',
      'Continue along CS & AI Wing path (165 m)',
    ],
  },
};

function InteractiveProjectDemo({ project }: { project: ProjectItem }) {
  const [selectedRoute, setSelectedRoute] = useState<string>('Main Gate->Library');
  const [selectedLang, setSelectedLang] = useState<'English' | 'Kannada' | 'Hindi'>('English');
  const [selectedTier, setSelectedTier] = useState<'General' | 'Clubhouse' | 'VIP Matside'>('Clubhouse');
  const [gestureIndex, setGestureIndex] = useState(0);
  const [farmerTab, setFarmerTab] = useState<'Crop Guidance' | 'Soil & Weather' | 'Farmer Support'>('Crop Guidance');

  const GESTURES = [
    { label: 'Hello', confidence: 'MediaPipe 21 Landmarks', spoken: 'Hello, nice to meet you.' },
    { label: 'Thank You', confidence: 'TFLite Classifier', spoken: 'Thank you very much.' },
    { label: 'Help Needed', confidence: 'Real-Time Stream', spoken: 'I need assistance, please.' },
  ];

  const DOSAGE_COPY = {
    English: 'Take 1 tablet after breakfast at 8:30 AM and 1 tablet after dinner.',
    Kannada: 'ಬೆಳಗಿನ ಉಪಹಾರದ ನಂತರ ಬೆಳಿಗ್ಗೆ 8:30 ಕ್ಕೆ 1 ಮಾತ್ರೆ ಮತ್ತು ರಾತ್ರಿ ಊಟದ ನಂತರ 1 ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ.',
    Hindi: 'सुबह 8:30 बजे नाश्ते के बाद 1 गोली और रात के खाने के बाद 1 गोली लें।',
  };

  if (project.id === 'reva-verse') {
    const route = REVA_ROUTES[selectedRoute];
    return (
      <div className="rounded-xl bg-[#08090D] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-sm font-semibold text-white">
              Shortest-Path Route Explorer (Dijkstra + Haversine)
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Select a campus route to inspect graph nodes and Haversine path distance.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(REVA_ROUTES).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedRoute(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedRoute === key
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                    : 'bg-[#11131B] text-zinc-300 border border-white/10 hover:text-white'
                }`}
              >
                {key.replace('->', ' → ')}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {route.path.map((node, i) => (
            <div key={node} className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-[#12141D] border border-[#00E5FF]/35 text-xs font-medium text-sky-200">
                {node}
              </span>
              {i < route.path.length - 1 && (
                <span className="text-[#00E5FF] text-xs font-mono">→</span>
              )}
            </div>
          ))}
          <span className="ml-auto font-mono-tabular text-xs font-semibold text-[#00E5FF]">
            Total Distance: {route.distance}
          </span>
        </div>

        <ul className="space-y-1.5 pt-2 border-t border-white/8 text-xs text-zinc-300">
          {route.steps.map((s) => (
            <li key={s} className="flex items-start gap-2">
              <span className="text-[#8B5CF6] mt-0.5">•</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (project.id === 'safedose-ai') {
    return (
      <div className="rounded-xl bg-[#08090D] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-sm font-semibold text-white">
              Multilingual Voice Guidance Preview
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Switch language output for OCR-extracted prescription instructions.
            </p>
          </div>
          <div className="flex gap-1.5">
            {(['English', 'Kannada', 'Hindi'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedLang === lang
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                    : 'bg-[#11131B] text-zinc-300 border border-white/10 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-lg bg-[#10121A] border border-white/8 flex items-start gap-3">
          <Volume2 className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs text-zinc-400 mb-1">Spoken Schedule Output ({selectedLang})</p>
            <p className="text-sm text-zinc-100 leading-relaxed">{DOSAGE_COPY[selectedLang]}</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'sign-speak') {
    const active = GESTURES[gestureIndex];
    return (
      <div className="rounded-xl bg-[#08090D] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-sm font-semibold text-white">
              Gesture-to-Speech Pipeline Preview
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Select a gesture sample to see MediaPipe + TFLite translation output.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {GESTURES.map((g, i) => (
              <button
                key={g.label}
                type="button"
                onClick={() => setGestureIndex(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  gestureIndex === i
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                    : 'bg-[#11131B] text-zinc-300 border border-white/10 hover:text-white'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-lg bg-[#10121A] border border-white/8">
            <p className="text-xs text-zinc-400">Detected Gesture</p>
            <p className="mt-1 font-display text-base font-semibold text-white">{active.label}</p>
            <p className="mt-1 text-xs text-[#00E5FF]">{active.confidence}</p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#10121A] border border-white/8">
            <p className="text-xs text-zinc-400">Text & Speech Output</p>
            <p className="mt-1 text-sm text-zinc-100">“{active.spoken}”</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'pkl-ticket-booking') {
    const tiers = {
      General: { section: 'Upper Bowl · Stand C', price: '₹499' },
      Clubhouse: { section: 'Mid Tier · East Wing', price: '₹1,199' },
      'VIP Matside': { section: 'Courtside · Row A', price: '₹2,499' },
    } as const;
    return (
      <div className="rounded-xl bg-[#08090D] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-sm font-semibold text-white">
              Stadium Seat Tier Preview
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Compare arena seating tiers inside the booking flow.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['General', 'Clubhouse', 'VIP Matside'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedTier === tier
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                    : 'bg-[#11131B] text-zinc-300 border border-white/10 hover:text-white'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-lg bg-[#10121A] border border-white/8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">{selectedTier} Pass</p>
            <p className="text-xs text-zinc-400 mt-0.5">{tiers[selectedTier].section}</p>
          </div>
          <p className="font-mono-tabular text-lg font-bold text-[#00E5FF]">
            {tiers[selectedTier].price}
          </p>
        </div>
      </div>
    );
  }

  if (project.id === 'farmer-connect') {
    const topics = {
      'Crop Guidance': {
        focus: 'Seasonal Sowing & Crop Reference',
        summary: 'Structured regional crop calendars and practical cultivation checklists organized for easy reading.',
      },
      'Soil & Weather': {
        focus: 'Field Condition Awareness',
        summary: 'Accessible moisture, soil readiness, and seasonal weather planning guidance in a single view.',
      },
      'Farmer Support': {
        focus: 'Resource & Scheme Directory',
        summary: 'Centralized support links and practical agricultural information designed for rural accessibility.',
      },
    } as const;
    return (
      <div className="rounded-xl bg-[#08090D] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-sm font-semibold text-white">
              Agricultural Support Module Overview
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Explore the core information modules planned in Farmer Connect.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['Crop Guidance', 'Soil & Weather', 'Farmer Support'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFarmerTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  farmerTab === tab
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                    : 'bg-[#11131B] text-zinc-300 border border-white/10 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-lg bg-[#10121A] border border-white/8">
          <p className="text-xs font-medium text-[#00E5FF]">{topics[farmerTab].focus}</p>
          <p className="mt-1.5 text-sm text-zinc-200 leading-relaxed">
            {topics[farmerTab].summary}
          </p>
        </div>
      </div>
    );
  }

  return null;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/84 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl my-auto rounded-2xl bg-[#090D18] border border-[#8B5CF6]/40 shadow-[0_30px_100px_rgba(0,0,0,0.88)] overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#060912] shrink-0">
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="font-mono-tabular text-[#00E5FF] font-semibold">
              {project.number} — Project
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            {project.isTeamProject && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#60A5FA] font-medium">Team Project</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project presentation"
            className="w-9 h-9 rounded-lg border border-white/10 hover:border-white/25 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-7">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm sm:text-base text-[#A78BFA] font-medium">
              {project.tagline}
            </p>
          </div>

          {/* Screenshot Banner */}
          <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-[#05070E]">
            {!imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                onError={() => setImgError(true)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141620] to-[#08090D]">
                <Layers className="w-10 h-10 text-[#00E5FF] mb-3" />
                <p className="font-display text-lg font-semibold text-white">{project.title}</p>
                <p className="text-xs text-zinc-400 mt-1">{project.tagline}</p>
              </div>
            )}
          </div>

          {/* Objective & Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[#050812] border border-white/8">
              <h4 className="font-display text-sm font-semibold text-white mb-2">
                Project Overview
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed">{project.description}</p>
            </div>
            <div className="p-5 rounded-xl bg-[#050812] border border-white/8">
              <h4 className="font-display text-sm font-semibold text-white mb-2">
                Objective &amp; Problem Solved
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed">{project.purpose}</p>
            </div>
          </div>

          {/* Contribution Callout */}
          <div className="p-5 rounded-xl bg-[#60A5FA]/[0.06] border border-[#60A5FA]/28">
            <div className="flex items-center gap-2.5 mb-2.5">
              <Users className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
              <h4 className="font-display text-sm font-semibold text-white">
                {project.teamRole || 'My Role & Contribution'}
              </h4>
            </div>
            <p className="text-sm text-zinc-200 leading-relaxed">{project.contribution}</p>
            {project.isTeamProject && project.contributions && (
              <ul className="mt-3 pt-3 border-t border-white/10 space-y-2">
                {project.contributions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <CheckCircle2
                      className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Key Features */}
          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-3">
              Key Capabilities &amp; Architecture
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="p-4 rounded-xl bg-[#08090D] border border-white/8 flex items-start gap-2.5"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-zinc-300 leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Walkthrough */}
          <InteractiveProjectDemo project={project} />

          {/* Tech Stack & Footer Links */}
          <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
              <span className="text-zinc-500 font-medium">Stack:</span>
              {project.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5 text-zinc-200">
                  <span>{tech}</span>
                  {idx < project.technologies.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#00E5FF]/45 text-[#00E5FF] text-xs font-semibold hover:bg-[#00E5FF]/10 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 text-xs font-semibold hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
