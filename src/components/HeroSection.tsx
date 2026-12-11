import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleFrameMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    });
  };

  const handleFrameMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-0 overflow-hidden"
    >
      {/* Ambient Hero Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[960px] h-[540px] opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.16) 0%, rgba(249, 115, 22, 0.08) 38%, rgba(56, 189, 248, 0.05) 64%, transparent 78%)',
        }}
      />

      {/* Main Split Grid */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 my-auto py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="font-mono text-xs sm:text-sm tracking-[0.26em] text-orange-400 uppercase mb-4">
              {PROFILE.heroGreeting}
            </p>

            <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.25rem] font-extrabold tracking-tight leading-[0.98] text-balance">
              <span className="bg-gradient-to-r from-white via-white to-orange-200 bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(239,68,68,0.28)]">
                {PROFILE.name.toUpperCase()}
              </span>
            </h1>

            {/* Clean unboxed roles with subtle typographic separators */}
            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-2 text-sm sm:text-base font-medium text-zinc-200">
              {PROFILE.heroRoles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3">
                  <span className={index === 1 ? 'text-sky-300' : 'text-zinc-100'}>
                    {role}
                  </span>
                  {index < PROFILE.heroRoles.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:inline text-[#EF4444]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#F97316] text-white font-semibold text-sm shadow-[0_0_32px_rgba(239,68,68,0.35)] hover:shadow-[0_0_45px_rgba(249,115,22,0.55)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 bg-[#0C0D12] hover:border-orange-400/50 hover:bg-[#13151D] text-zinc-100 font-medium text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
              >
                <Download className="w-4 h-4 text-orange-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/10 hover:border-sky-400/45 text-zinc-300 hover:text-white font-medium text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <Mail className="w-4 h-4 text-sky-400" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Cinematic Portrait Frame (Natural 1:1 Proportions) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div
              onMouseMove={handleFrameMouseMove}
              onMouseLeave={handleFrameMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="group relative w-full max-w-[440px] lg:max-w-none aspect-square rounded-2xl p-[1.5px] bg-gradient-to-br from-[#EF4444]/80 via-[#F97316]/35 to-[#38BDF8]/60 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_56px_rgba(239,68,68,0.2)] hover:shadow-[0_28px_90px_rgba(0,0,0,0.9),0_0_72px_rgba(249,115,22,0.3)]"
            >
              <div className="relative w-full h-full rounded-[15px] bg-[#090A0F] overflow-hidden flex items-center justify-center p-2">
                {/* Ambient Crimson-Orange & Subtle Electric-Blue Rim Glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 20% 18%, rgba(239, 68, 68, 0.24), transparent 55%), radial-gradient(circle at 82% 82%, rgba(56, 189, 248, 0.2), transparent 55%)',
                  }}
                />

                {/* Corner Viewfinder Brackets */}
                <span aria-hidden="true" className="absolute top-4 left-4 z-20 w-5 h-5 border-t-2 border-l-2 border-[#EF4444]/85 rounded-tl-sm" />
                <span aria-hidden="true" className="absolute top-4 right-4 z-20 w-5 h-5 border-t-2 border-r-2 border-[#38BDF8]/85 rounded-tr-sm" />
                <span aria-hidden="true" className="absolute bottom-4 left-4 z-20 w-5 h-5 border-b-2 border-l-2 border-[#F97316]/85 rounded-bl-sm" />
                <span aria-hidden="true" className="absolute bottom-4 right-4 z-20 w-5 h-5 border-b-2 border-r-2 border-[#EF4444]/85 rounded-br-sm" />

                {!portraitError ? (
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#08090D]">
                    <img
                      src={PROFILE.portraitImage}
                      alt="Jeevan Gowda professional portrait"
                      onError={() => setPortraitError(true)}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    {/* Subtle radial vignette & bottom scrim so portrait blends naturally into obsidian */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, transparent 56%, rgba(5, 5, 7, 0.42) 100%), linear-gradient(to top, rgba(5, 5, 7, 0.88) 0%, rgba(5, 5, 7, 0.24) 32%, transparent 60%)',
                      }}
                    />
                    <div className="absolute bottom-4 left-5 right-5 z-10">
                      <p className="font-display text-lg font-semibold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs text-zinc-300">
                        B.Tech CSE (AI &amp; ML) · REVA University
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 flex flex-col items-center text-center max-w-xs p-6">
                    <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-[#EF4444]/35 animate-[spin_18s_linear_infinite]"
                        style={{ borderTopColor: '#F97316', borderRightColor: 'transparent' }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-3 rounded-full border border-[#38BDF8]/30 animate-[spin_12s_linear_infinite_reverse]"
                        style={{ borderBottomColor: '#38BDF8', borderLeftColor: 'transparent' }}
                      />
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#161822] to-[#0B0C11] border border-white/15 flex items-center justify-center shadow-[0_0_45px_rgba(239,68,68,0.28)]">
                        <span className="font-display text-3xl font-extrabold tracking-widest bg-gradient-to-br from-white via-orange-200 to-[#EF4444] bg-clip-text text-transparent">
                          {PROFILE.initials}
                        </span>
                      </div>
                    </div>
                    <p className="font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      B.Tech CSE (AI &amp; ML) · REVA University
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scrolling Technology Ticker */}
      <div className="relative z-10 w-full border-y border-white/10 bg-[#08090D]/90 py-3.5 overflow-hidden">
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              {PROFILE.tickerItems.map((tech) => (
                <div key={`${dup}-${tech}`} className="flex items-center gap-8 shrink-0">
                  <span className="font-mono text-xs sm:text-sm tracking-[0.22em] text-zinc-300 font-medium whitespace-nowrap">
                    {tech}
                  </span>
                  <span className="text-[#EF4444] text-xs" aria-hidden="true">
                    •
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
