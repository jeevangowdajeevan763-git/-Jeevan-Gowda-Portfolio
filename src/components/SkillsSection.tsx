import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { SkillIcon } from './TechIcons';

type CategoryFilter = 'All' | SkillItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Programming',
  'Web Development',
  'Database & Tools',
  'Additional Interests',
];

function SkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group relative rounded-xl bg-[#0C0D12] border border-white/10 hover:border-[#EF4444]/45 p-5 flex items-start gap-4 transition-colors duration-200 hover:shadow-[0_14px_34px_rgba(239,68,68,0.1)]"
    >
      <div className="w-12 h-12 rounded-lg bg-[#08090D] border border-white/10 group-hover:border-orange-400/40 flex items-center justify-center shrink-0 transition-colors">
        <SkillIcon iconKey={skill.iconKey} className="w-7 h-7" />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-base font-semibold text-white leading-snug">
          {skill.name}
        </h3>
        <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{skill.subtitle}</p>
        <p className="mt-2 text-[11px] text-zinc-500">{skill.category}</p>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');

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
            <p className="font-mono text-xs tracking-[0.22em] text-orange-400 uppercase mb-3">
              02. Technical Stack
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Languages, Tools & Core Focus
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
                  onClick={() => setFilter(category)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444] ${
                    active
                      ? 'bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3D Tilt Skill Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleSkills.map((skill, idx) => (
            <SkillCard key={skill.name} skill={skill} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
