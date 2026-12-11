import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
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
      <div className="relative min-h-screen bg-[#050507] text-[#F4F5F8] selection:bg-[#8B5CF6]/35 selection:text-white">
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
