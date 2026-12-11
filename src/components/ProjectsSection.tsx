import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, Eye, Github, Layers, Users } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const REVA_HIGHLIGHTS = [
  'Campus Network Data',
  'Data Structures & Types',
  'Haversine Distance Utilities',
  'Dijkstra Shortest-Path',
  'Interactive Campus Map',
  'Route Planning',
];

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isRevaShowcase = project.id === 'reva-verse';

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 4, ry: x * 4 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`project-border-glow rounded-2xl p-[1px] ${
        isRevaShowcase
          ? 'lg:col-span-2 bg-gradient-to-br from-[#EF4444]/40 via-white/15 to-[#38BDF8]/40 shadow-[0_24px_70px_rgba(0,0,0,0.65)]'
          : 'bg-white/10'
      }`}
    >
      <div
        className={`relative z-10 h-full rounded-[15px] bg-[#0B0C11] overflow-hidden flex flex-col ${
          isRevaShowcase ? 'lg:grid lg:grid-cols-12 items-stretch' : ''
        }`}
      >
        {/* Project Visual */}
        <div
          className={`relative overflow-hidden bg-[#07080C] ${
            isRevaShowcase ? 'lg:col-span-6 aspect-video lg:aspect-auto lg:h-full' : 'aspect-video'
          }`}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141724] to-[#08090D]">
              <Layers className="w-9 h-9 text-[#EF4444] mb-2" />
              <p className="font-display text-base font-semibold text-white">{project.title}</p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C11] via-transparent to-transparent opacity-70"
          />
        </div>

        {/* Project Details */}
        <div
          className={`p-6 sm:p-8 flex flex-col justify-between ${
            isRevaShowcase ? 'lg:col-span-6' : 'flex-1'
          }`}
        >
          <div>
            {/* Unboxed Metadata Line (Zero-Pill Rule) */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-mono-tabular text-orange-400 font-semibold">
                Project {project.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              {isRevaShowcase && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-orange-300 font-medium">
                    <Compass className="w-3 h-3" aria-hidden="true" />
                    Featured Spotlight
                  </span>
                </>
              )}
              {project.isTeamProject && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-sky-400 font-medium">
                    <Users className="w-3 h-3" aria-hidden="true" />
                    Team Project
                  </span>
                </>
              )}
            </div>

            <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {project.title}
            </h3>

            <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
              {project.description}
            </p>

            {/* REVA Verse Prominent Highlights & Contribution Clarity */}
            {isRevaShowcase && (
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-zinc-200">
                  {REVA_HIGHLIGHTS.map((item) => (
                    <div
                      key={item}
                      className="px-3 py-2 rounded-lg bg-[#08090D] border border-white/8 truncate"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-sky-300/95 leading-relaxed">
                  <span className="font-semibold text-sky-200">My Contribution:</span> Worked on campus network data, structured data models/types, Haversine distance calculation utilities, and campus map-related components within the team.
                </p>
              </div>
            )}

            {/* Unboxed Technology Stack */}
            <div className="mt-4 pt-4 border-t border-white/8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
              {project.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span className="text-zinc-200">{tech}</span>
                  {idx < project.technologies.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-600">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white text-xs font-semibold hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Details</span>
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-[#08090D] hover:border-white/35 text-zinc-200 hover:text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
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
            <p className="font-mono text-xs tracking-[0.22em] text-orange-400 uppercase mb-3">
              03. Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Software, computer vision, and campus navigation projects built independently and in collaborative teams. Select View Details on any card for an interactive walkthrough.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
