import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { Portfolio } from '@/components/sections/Portfolio';
import { Services } from '@/components/sections/Services';
import { TechStack } from '@/components/sections/TechStack';
import { AmbientSpotlight } from '@/components/ui/AmbientSpotlight';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Preloader } from '@/components/ui/Preloader';
import { ResumeModal } from '@/components/ui/ResumeModal';
import { Toast } from '@/components/ui/Toast';

export function App() {
  const [ready, setReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        {/* Global matte grain, ambient orange spotlight, and custom cursor */}
        <div aria-hidden="true" className="film-grain" />
        <AmbientSpotlight />
        <CustomCursor />
        <ScrollProgress />

        {/* Fast kinetic minimal preloader */}
        <Preloader onComplete={handlePreloaderComplete} />

        {/* Skip link for keyboard navigation */}
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <Navbar />

        <main className="relative z-20">
          <Hero ready={ready} onOpenResume={() => setResumeOpen(true)} />
          <Services />
          <About />
          <TechStack />
          <Portfolio />
          <Contact onNotify={showToast} />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}

export default App;
