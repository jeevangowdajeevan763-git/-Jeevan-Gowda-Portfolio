import { useCallback, useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import type { ProjectItem } from './data/portfolioData';
import { CinematicIntro } from './components/CinematicIntro';
import { ParticleFieldCanvas } from './components/ParticleFieldCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DeveloperUniverse3D } from './components/DeveloperUniverse3D';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { DeveloperTerminal } from './components/DeveloperTerminal';
import { EducationSection } from './components/EducationSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { EasterEggOverlay } from './components/EasterEggOverlay';
import { SoundToggle } from './components/SoundToggle';
import { AskJeevanAssistant } from './components/AskJeevanAssistant';
import { Footer } from './components/Footer';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else if (!selectedProject && !resumeOpen) {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro, selectedProject, resumeOpen]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#04050A] text-[#F4F5F8] selection:bg-[#8B5CF6]/35 selection:text-white">
        {/* Scroll Progress Beam */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
          className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-gradient-to-r from-[#8B5CF6] via-[#00E5FF] to-[#60A5FA] shadow-[0_0_12px_rgba(0,229,255,0.75)] pointer-events-none"
        />

        <CustomCursor />

        <ParticleFieldCanvas />
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <DeveloperUniverse3D />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <DeveloperTerminal onSelectProject={setSelectedProject} />
          <EducationSection />
          <TimelineSection />
          <ContactSection />
        </main>
        <Footer onReplayIntro={handleReplayIntro} />

        {!showIntro && <SoundToggle />}
        {!showIntro && <AskJeevanAssistant onSelectProject={setSelectedProject} />}
        <EasterEggOverlay />

        {showIntro && (
          <CinematicIntro key={introKey} onComplete={handleIntroComplete} />
        )}

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
