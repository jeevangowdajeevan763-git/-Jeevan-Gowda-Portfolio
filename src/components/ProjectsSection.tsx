import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, Eye, Github, Layers, Users } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticButton';
import { playHoverTick } from '../utils/soundEffects';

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

function CinematicProjectShowcase({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    glareX: 50,
    glareY: 50,
    hovered: false,
  });

  const isRevaShowcase = project.id === 'reva-verse';
  const mediaRight = index % 2 === 1;

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(ny - 0.5) * 4.5,
      ry: (nx - 0.5) * 4.5,
      glareX: nx * 100,
      glareY: ny * 100,
      hovered: true,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => playHoverTick()}
      onMouseLeave={() =>
        setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, hovered: false })
      }
      style={{
        transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
          tilt.hovered ? -4 : 0
        }px)`,
        transition: tilt.hovered
          ? 'transform 90ms linear'
          : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`project-border-glow rounded-2xl p-[1px] ${
        isRevaShowcase
          ? 'bg-gradient-to-br from-[#8B5CF6]/60 via-[#00E5FF]/45 to-[#60A5FA]/60 shadow-[0_26px_80px_rgba(0,0,0,0.75)]'
          : 'bg-white/12 hover:shadow-[0_22px_65px_rgba(139,92,246,0.14)]'
      }`}
    >
      <div className="relative z-10 rounded-[15px] bg-gradient-to-br from-[#0A0E1C] via-[#070912] to-[#06070E] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Interactive Specular Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
          style={{
            opacity: tilt.hovered ? 0.45 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(0, 229, 255, 0.12), rgba(139, 92, 246, 0.08) 34%, transparent 65%)`,
          }}
        />

        {/* Large Clickable Cinematic Visual Showcase */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open interactive details for ${project.title}`}
          className={`group/media relative overflow-hidden bg-[#05070E] aspect-video lg:aspect-auto lg:min-h-[390px] lg:col-span-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
            mediaRight ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover/media:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141724] to-[#08090D]">
              <Layers className="w-10 h-10 text-[#00E5FF] mb-3" />
              <p className="font-display text-lg font-semibold text-white">{project.title}</p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] via-transparent to-transparent opacity-80"
          />
          <div className="absolute bottom-4 left-5 right-5 z-10 flex items-center justify-between gap-3">
            <span className="font-mono-tabular text-xs font-semibold tracking-[0.18em] text-[#00E5FF]/95">
              {project.number} — {project.title.toUpperCase()}
            </span>
            <span className="text-[11px] font-medium text-zinc-200 opacity-0 group-hover/media:opacity-100 transition-opacity inline-flex items-center gap-1">
              <span>Inspect</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
            </span>
          </div>
        </button>

        {/* Immersive Presentation Content */}
        <div
          className={`relative z-10 p-6 sm:p-8 lg:p-10 lg:col-span-6 flex flex-col justify-between ${
            mediaRight ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            {/* Unboxed Metadata Row */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-mono-tabular text-[#00E5FF] font-semibold">
                {project.number} — Project
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              {isRevaShowcase && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#A78BFA] font-medium">
                    <Compass className="w-3 h-3" aria-hidden="true" />
                    Campus Graph Spotlight
                  </span>
                </>
              )}
              {project.isTeamProject && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#60A5FA] font-medium">
                    <Users className="w-3 h-3" aria-hidden="true" />
                    Team Project
                  </span>
                </>
              )}
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#A78BFA]">{project.tagline}</p>

            <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.description}
            </p>
            <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              {project.purpose}
            </p>

            {/* REVA Verse Specific Technical Highlights */}
            {isRevaShowcase && (
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-zinc-200">
                {REVA_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="px-3 py-2 rounded-lg bg-[#050812] border border-white/8 truncate"
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}

            {/* Actual Contribution Line */}
            <p className="mt-4 text-xs sm:text-sm text-[#93C5FD] leading-relaxed">
              <span className="font-semibold text-white">Contribution:</span>{' '}
              {project.contribution}
            </p>

            {/* Unboxed Tech Stack */}
            <div className="mt-5 pt-4 border-t border-white/8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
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

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <MagneticWrapper>
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 text-xs font-semibold hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Explore Project</span>
              </button>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-[#060914] hover:border-[#00E5FF]/50 text-zinc-200 hover:text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            {project.liveDemoUrl && (
              <MagneticWrapper>
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#00E5FF]/35 bg-[#0A111A] hover:border-[#00E5FF] text-[#00E5FF] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </MagneticWrapper>
            )}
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
            <p className="font-mono text-xs tracking-[0.22em] text-[#00E5FF] uppercase mb-3">
              03. Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Immersive Project Presentations
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Large-format project walkthroughs across OCR healthcare, computer vision, campus graph routing, agritech, and web applications.
          </p>
        </motion.div>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <CinematicProjectShowcase
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
