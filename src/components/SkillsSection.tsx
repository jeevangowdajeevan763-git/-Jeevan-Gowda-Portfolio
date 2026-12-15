import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { SkillIcon } from './TechIcons';
import { playClickSound, playHoverTick } from '../utils/soundEffects';

type CategoryFilter = 'All' | SkillItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Programming Languages',
  'Web',
  'Database & Tools',
  'Additional Interests',
];

interface UniverseNode {
  key: SkillItem['iconKey'];
  x: number;
  y: number;
  connections: SkillItem['iconKey'][];
}

const UNIVERSE_LAYOUT: UniverseNode[] = [
  { key: 'python', x: 50, y: 24, connections: ['ai', 'ml', 'data', 'github'] },
  { key: 'ai', x: 30, y: 17, connections: ['python', 'ml'] },
  { key: 'ml', x: 70, y: 17, connections: ['python', 'ai', 'data'] },
  { key: 'data', x: 83, y: 42, connections: ['python', 'ml', 'mysql'] },
  { key: 'c', x: 14, y: 42, connections: ['java', 'software'] },
  { key: 'java', x: 26, y: 60, connections: ['c', 'software', 'mysql'] },
  { key: 'software', x: 50, y: 51, connections: ['python', 'java', 'javascript', 'github', 'c'] },
  { key: 'javascript', x: 38, y: 80, connections: ['html', 'css', 'software', 'firebase'] },
  { key: 'html', x: 18, y: 82, connections: ['css', 'javascript'] },
  { key: 'css', x: 54, y: 85, connections: ['html', 'javascript'] },
  { key: 'firebase', x: 71, y: 74, connections: ['javascript', 'github', 'software'] },
  { key: 'mysql', x: 77, y: 57, connections: ['java', 'data', 'software'] },
  { key: 'github', x: 87, y: 79, connections: ['python', 'firebase', 'software'] },
];

function SkillGalaxy({
  activeCategory,
  activeKey,
  onSelectKey,
  onInspectSkill,
}: {
  activeCategory: CategoryFilter;
  activeKey: SkillItem['iconKey'];
  onSelectKey: (key: SkillItem['iconKey']) => void;
  onInspectSkill: (skill: SkillItem) => void;
}) {
  const activeSkill = SKILLS.find((s) => s.iconKey === activeKey) || SKILLS[0];
  const activeNode =
    UNIVERSE_LAYOUT.find((n) => n.key === activeKey) || UNIVERSE_LAYOUT[0];

  const edges: { from: UniverseNode; to: UniverseNode; key: string }[] = [];
  const seen = new Set<string>();
  UNIVERSE_LAYOUT.forEach((node) => {
    node.connections.forEach((targetKey) => {
      const pair = [node.key, targetKey].sort().join('-');
      if (seen.has(pair)) return;
      seen.add(pair);
      const targetNode = UNIVERSE_LAYOUT.find((n) => n.key === targetKey);
      if (targetNode) {
        edges.push({ from: node, to: targetNode, key: pair });
      }
    });
  });

  return (
    <div className="mb-10 rounded-2xl bg-gradient-to-br from-[#080C18] to-[#050710] border border-white/10 p-5 sm:p-6 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/8">
        <div>
          <h3 className="font-display text-base sm:text-lg font-semibold text-white">
            Skill Galaxy
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Select or hover any glowing technology node to inspect its details and connected stack.
          </p>
        </div>

        <span className="font-mono text-[11px] tracking-[0.16em] text-[#00E5FF] uppercase">
          {UNIVERSE_LAYOUT.length} Interactive Nodes
        </span>
      </div>

      {/* Interactive Constellation Stage */}
      <div className="relative mt-4 h-[350px] sm:h-[400px] w-full rounded-xl bg-[#040711] border border-white/8 overflow-hidden">
        {/* Radial Glow Behind Active Node */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-300"
          style={{
            background: `radial-gradient(circle at ${activeNode.x}% ${activeNode.y}%, rgba(0, 229, 255, 0.22), rgba(139, 92, 246, 0.14) 28%, transparent 62%)`,
          }}
        />

        {/* Subtle Orbital Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full border border-dashed border-[#00E5FF]/[0.12] animate-[spin_42s_linear_infinite]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full border border-[#8B5CF6]/[0.14] animate-[spin_58s_linear_infinite_reverse]"
        />

        {/* Glowing Connection Lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {edges.map((edge) => {
            const isHighlighted =
              edge.from.key === activeKey || edge.to.key === activeKey;
            return (
              <line
                key={edge.key}
                x1={edge.from.x}
                y1={edge.from.y}
                x2={edge.to.x}
                y2={edge.to.y}
                stroke={isHighlighted ? '#00E5FF' : 'rgba(139, 92, 246, 0.28)'}
                strokeWidth={isHighlighted ? '0.45' : '0.2'}
                strokeOpacity={isHighlighted ? 0.92 : 0.45}
              />
            );
          })}
        </svg>

        {/* Floating Interactive Skill Nodes */}
        {UNIVERSE_LAYOUT.map((node, idx) => {
          const skill = SKILLS.find((s) => s.iconKey === node.key);
          if (!skill) return null;
          const isSelected = node.key === activeKey;
          const isConnected = activeNode.connections.includes(node.key);
          const matchesCategory =
            activeCategory === 'All' || skill.category === activeCategory;

          return (
            <motion.button
              key={node.key}
              type="button"
              onMouseEnter={() => {
                onSelectKey(node.key);
                playHoverTick();
              }}
              onClick={() => {
                onSelectKey(node.key);
                playClickSound();
              }}
              animate={{
                y: [0, idx % 2 === 0 ? -4 : 4, 0],
              }}
              transition={{
                duration: 3.4 + (idx % 3) * 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              aria-label={`${skill.name} — ${skill.category}: ${skill.subtitle}`}
              className={`absolute flex items-center gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl border transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
                isSelected
                  ? 'z-20 bg-[#121933] border-[#00E5FF]/90 shadow-[0_0_28px_rgba(0,229,255,0.42)] scale-105 opacity-100'
                  : !matchesCategory
                  ? 'z-0 bg-[#0A0D18]/70 border-white/6 opacity-35 hover:opacity-85'
                  : isConnected
                  ? 'z-10 bg-[#101529] border-[#8B5CF6]/70 shadow-[0_0_18px_rgba(139,92,246,0.3)] opacity-100'
                  : 'z-0 bg-[#090C16]/92 border-white/12 opacity-85 hover:opacity-100'
              }`}
            >
              <SkillIcon iconKey={skill.iconKey} className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-zinc-100">
                {skill.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Inline Skill Information Panel */}
      <div className="mt-4 rounded-xl bg-[#050812] border border-white/10 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-[#0A0E1D] border border-[#00E5FF]/40 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,229,255,0.16)]">
            <SkillIcon iconKey={activeSkill.iconKey} className="w-7 h-7" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-display text-base sm:text-lg font-bold text-white">
                {activeSkill.detailTitle}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span className="text-[#00E5FF] font-medium">{activeSkill.category}</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl">
              {activeSkill.details}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onInspectSkill(activeSkill);
            playClickSound();
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#8B5CF6]/45 bg-[#0D1122] hover:border-[#00E5FF] text-xs font-semibold text-zinc-100 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Full Skill Details</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function SkillCard({
  skill,
  index,
  selected,
  onSelect,
}: {
  skill: SkillItem;
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        onMouseMove={onMouseMove}
        onMouseEnter={() => playHoverTick()}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        onClick={onSelect}
        aria-label={`Inspect details for ${skill.detailTitle}`}
        style={{
          transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`w-full h-full text-left group relative rounded-xl bg-gradient-to-br from-[#0A0E1B] to-[#070912] border p-5 flex items-start gap-4 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
          selected
            ? 'border-[#00E5FF]/65 shadow-[0_14px_34px_rgba(0,229,255,0.16)]'
            : 'border-white/10 hover:border-[#8B5CF6]/55 hover:shadow-[0_14px_34px_rgba(139,92,246,0.16)]'
        }`}
      >
        <div className="w-12 h-12 rounded-lg bg-[#050812] border border-white/10 group-hover:border-[#00E5FF]/45 flex items-center justify-center shrink-0 transition-colors">
          <SkillIcon iconKey={skill.iconKey} className="w-7 h-7" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-white leading-snug">
              {skill.name}
            </h3>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#00E5FF] transition-colors shrink-0"
              aria-hidden="true"
            />
          </div>
          <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{skill.subtitle}</p>
          <p className="mt-2 text-[11px] text-[#60A5FA]">{skill.category}</p>
        </div>
      </button>
    </motion.div>
  );
}

function SkillDetailsModal({
  skill,
  onClose,
}: {
  skill: SkillItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!skill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [skill, onClose]);

  if (!skill) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-details-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-[#0C0D12] border border-[#8B5CF6]/45 shadow-[0_28px_80px_rgba(0,0,0,0.85)] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-white/10 bg-[#090A0F]">
          <span className="font-mono text-xs tracking-[0.18em] text-[#00E5FF] uppercase">
            Skill Details
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#08090D] border border-[#00E5FF]/40 flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(0,229,255,0.16)]">
              <SkillIcon iconKey={skill.iconKey} className="w-8 h-8" />
            </div>
            <div>
              <h3
                id="skill-details-title"
                className="font-display text-xl sm:text-2xl font-bold text-white"
              >
                {skill.detailTitle}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#60A5FA]">{skill.category}</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#08090D] border border-white/8 p-4">
            <p className="text-sm text-zinc-200 leading-relaxed">{skill.details}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function SkillsSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [galaxyActiveKey, setGalaxyActiveKey] = useState<SkillItem['iconKey']>('c');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const visibleSkills =
    filter === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 border-t border-white/6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#00E5FF] uppercase mb-3">
              02. Skill Galaxy
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Languages, Tools &amp; Core Focus
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0C0D12] border border-white/10"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(category);
                    playClickSound();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
                    active
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive Skill Galaxy Constellation */}
        <SkillGalaxy
          activeCategory={filter}
          activeKey={galaxyActiveKey}
          onSelectKey={setGalaxyActiveKey}
          onInspectSkill={setSelectedSkill}
        />

        {/* 3D Tilt Skill Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleSkills.map((skill, idx) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={idx}
              selected={selectedSkill?.iconKey === skill.iconKey}
              onSelect={() => {
                setGalaxyActiveKey(skill.iconKey);
                setSelectedSkill(skill);
                playClickSound();
              }}
            />
          ))}
        </div>
      </div>

      <SkillDetailsModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </section>
  );
}
