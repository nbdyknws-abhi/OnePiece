import React, { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import IntroLoading from './components/IntroLoading';
import HeroSection from './components/HeroSection';
import CrewSection from './components/CrewSection';
import JourneyTimeline from './components/JourneyTimeline';
import WorldMapSection from './components/WorldMapSection';
import MangaMemory from './components/MangaMemory';
import SoundtrackUI from './components/SoundtrackUI';
import FinalSection from './components/FinalSection';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Initial Loading Sequence (Simulated)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => {
      lenis.destroy();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="bg-[#020c1b] min-h-screen text-white font-anime selection:bg-crimson selection:text-white">
      {loading ? (
        <IntroLoading />
      ) : (
        <main>
          <HeroSection />
          <CrewSection />
          <JourneyTimeline />
          <WorldMapSection />
          <MangaMemory />
          <SoundtrackUI />
          <FinalSection />
        </main>
      )}
    </div>
  );
}

export default App;
