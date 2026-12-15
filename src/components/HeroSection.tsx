import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticButton';
import { HeroOrbCanvas } from './HeroOrbCanvas';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleFrameMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: -(ny - 0.5) * 10,
      rotateY: (nx - 0.5) * 10,
      glareX: nx * 100,
      glareY: ny * 100,
      active: true,
    });
  };

  const handleFrameMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-0 overflow-hidden"
    >
      {/* Ambient Midnight Navy, Electric Violet & Cyan Hero Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[1040px] h-[560px] opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(30, 58, 138, 0.24) 0%, rgba(139, 92, 246, 0.18) 34%, rgba(0, 229, 255, 0.1) 58%, transparent 80%)',
        }}
      />

      {/* Main Split Grid */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 my-auto py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography, Tagline & Magnetic Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="font-mono text-xs sm:text-sm tracking-[0.26em] text-[#00E5FF] uppercase mb-3">
              {PROFILE.heroGreeting}
            </p>

            <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.25rem] font-extrabold tracking-tight leading-[0.98] text-balance">
              <span className="bg-gradient-to-r from-white via-[#E0F2FE] to-[#A78BFA] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(139,92,246,0.32)]">
                {PROFILE.name.toUpperCase()}
              </span>
            </h1>

            <p className="mt-4 font-mono text-xs sm:text-sm tracking-[0.18em] text-[#60A5FA] uppercase font-semibold">
              {PROFILE.tagline}
            </p>

            {/* Professional Title Line */}
            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-2 text-sm sm:text-base font-medium text-zinc-200">
              {PROFILE.heroRoles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3">
                  <span className={index === 1 ? 'text-[#00E5FF]' : 'text-zinc-100'}>
                    {role}
                  </span>
                  {index < PROFILE.heroRoles.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:inline text-[#8B5CF6]">
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary Magnetic CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#00E5FF] text-slate-950 font-semibold text-sm shadow-[0_0_32px_rgba(0,229,255,0.28)] hover:shadow-[0_0_46px_rgba(139,92,246,0.45)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>View Projects</span>
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/15 bg-[#090D1A] hover:border-[#00E5FF]/55 hover:bg-[#0F162B] text-zinc-100 hover:text-white font-medium text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                >
                  <Mail className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
                  <span>Contact Me</span>
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/12 bg-[#070A14] hover:border-[#8B5CF6]/65 hover:bg-[#111528] text-zinc-200 font-medium text-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6]"
                >
                  <Download className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </MagneticWrapper>
            </div>
          </motion.div>

          {/* Right Column: 3D Kinetic Astrolabe + Cinematic Interactive Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            {/* 3D Animated Kinetic Orbital Astrolabe */}
            <HeroOrbCanvas />

            <div
              onMouseMove={handleFrameMouseMove}
              onMouseLeave={handleFrameMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: tilt.active
                  ? 'transform 90ms linear'
                  : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="group relative z-10 w-full max-w-[420px] lg:max-w-[440px] aspect-square rounded-2xl p-[1.5px] bg-gradient-to-br from-[#8B5CF6]/85 via-[#00E5FF]/60 to-[#60A5FA]/80 shadow-[0_24px_80px_rgba(0,0,0,0.88),0_0_56px_rgba(139,92,246,0.22)] hover:shadow-[0_28px_95px_rgba(0,0,0,0.92),0_0_76px_rgba(0,229,255,0.28)]"
            >
              <div className="relative w-full h-full rounded-[15px] bg-[#080B16] overflow-hidden flex items-center justify-center p-2">
                {/* Ambient Midnight Navy, Violet & Cyan Rim Glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 20% 18%, rgba(139, 92, 246, 0.24), transparent 55%), radial-gradient(circle at 82% 82%, rgba(0, 229, 255, 0.18), transparent 55%)',
                  }}
                />

                {/* Corner Viewfinder Brackets */}
                <span aria-hidden="true" className="absolute top-4 left-4 z-20 w-5 h-5 border-t-2 border-l-2 border-[#8B5CF6]/90 rounded-tl-sm" />
                <span aria-hidden="true" className="absolute top-4 right-4 z-20 w-5 h-5 border-t-2 border-r-2 border-[#00E5FF]/90 rounded-tr-sm" />
                <span aria-hidden="true" className="absolute bottom-4 left-4 z-20 w-5 h-5 border-b-2 border-l-2 border-[#60A5FA]/90 rounded-bl-sm" />
                <span aria-hidden="true" className="absolute bottom-4 right-4 z-20 w-5 h-5 border-b-2 border-r-2 border-[#8B5CF6]/90 rounded-br-sm" />

                {!portraitError ? (
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#060913]">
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
                    {/* Interactive Specular Glare */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                      style={{
                        opacity: tilt.active ? 0.55 : 0,
                        background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(0, 229, 255, 0.16), rgba(139, 92, 246, 0.1) 32%, transparent 65%)`,
                      }}
                    />
                    {/* Subtle radial vignette & bottom scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, transparent 56%, rgba(4, 5, 10, 0.42) 100%), linear-gradient(to top, rgba(4, 5, 10, 0.9) 0%, rgba(4, 5, 10, 0.25) 32%, transparent 60%)',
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
                        className="absolute inset-0 rounded-full border border-[#8B5CF6]/45 animate-[spin_18s_linear_infinite]"
                        style={{ borderTopColor: '#00E5FF', borderRightColor: 'transparent' }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-3 rounded-full border border-[#60A5FA]/35 animate-[spin_12s_linear_infinite_reverse]"
                        style={{ borderBottomColor: '#60A5FA', borderLeftColor: 'transparent' }}
                      />
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#161B30] to-[#0B0E1A] border border-white/15 flex items-center justify-center shadow-[0_0_45px_rgba(139,92,246,0.3)]">
                        <span className="font-display text-3xl font-extrabold tracking-widest bg-gradient-to-br from-[#E0F2FE] via-[#00E5FF] to-[#8B5CF6] bg-clip-text text-transparent">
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
      <div className="relative z-10 w-full border-y border-white/10 bg-[#060914]/92 py-3.5 overflow-hidden">
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              {PROFILE.tickerItems.map((tech) => (
                <div key={`${dup}-${tech}`} className="flex items-center gap-8 shrink-0">
                  <span className="font-mono text-xs sm:text-sm tracking-[0.22em] text-zinc-300 font-medium whitespace-nowrap">
                    {tech}
                  </span>
                  <span className="text-[#00E5FF] text-xs" aria-hidden="true">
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
