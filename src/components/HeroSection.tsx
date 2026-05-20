import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="hero-section" ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-ocean-900">
      {/* Background Ocean / Storm */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          y: yBackground,
          backgroundImage: 'radial-gradient(circle at center, #1a3a5a 0%, #0a192f 100%)'
        }}
      >
        {/* We would use Three.js here for real 3D ocean, but simulating with CSS/Framer for now */}
        <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIgZmlsbD0iI2ZmZiIvPjwvc3ZnPg==')] animate-pulse" />
      </motion.div>

      {/* Cinematic Lightning / Rain overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#020c1b] z-10"></div>

      <motion.div 
        className="relative z-20 text-center flex flex-col items-center px-4"
        style={{ y: yText, opacity }}
      >
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="font-pirate text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] mb-8"
        >
          THE GRAND LINE<br/>DOESN'T FORGIVE<br/>WEAK DREAMS.
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('crew-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="group relative px-12 py-4 font-anime font-bold text-xl tracking-widest uppercase overflow-hidden glassmorphism text-white transition-all duration-300 hover:haki-aura border border-crimson/30 hover:border-crimson"
        >
          <span className="relative z-10">SET SAIL</span>
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-crimson/0 via-crimson/20 to-crimson/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
        </motion.button>
      </motion.div>

      {/* Foreground Elements (Silhouettes of ships, waves) */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020c1b] to-transparent z-30" />
    </section>
  );
};

export default HeroSection;
