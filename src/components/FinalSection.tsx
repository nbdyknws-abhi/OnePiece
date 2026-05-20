import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FinalSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["50%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Golden Sunrise Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ 
          background: 'radial-gradient(circle at bottom center, #ffd700 0%, #cc5500 30%, #1a3a5a 80%, #0a192f 100%)',
          opacity
        }}
      />

      {/* Cherry blossoms / Embers (Simplified as dots for now) */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-50">
         {Array.from({ length: 30 }).map((_, i) => (
           <motion.div
             key={i}
             className="absolute w-2 h-2 bg-pink-300 rounded-full"
             style={{
               left: `${Math.random() * 100}%`,
               top: `-10%`,
             }}
             animate={{
               top: '110%',
               left: [`${Math.random() * 100}%`, `${Math.random() * 100 + 20}%`],
               rotate: [0, 360]
             }}
             transition={{
               duration: 5 + Math.random() * 5,
               repeat: Infinity,
               delay: Math.random() * 5,
               ease: "linear"
             }}
           />
         ))}
      </div>

      <motion.div 
        className="relative z-20 text-center flex flex-col items-center px-4"
        style={{ y: yText, opacity }}
      >
        <h2 className="font-pirate text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gold drop-shadow-[0_0_30px_rgba(255,215,0,0.5)] mb-12 uppercase tracking-wide">
          People’s dreams don’t ever end!!
        </h2>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px 10px rgba(255,215,0,0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('hero-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="group relative px-12 py-5 font-anime font-bold text-xl tracking-widest uppercase overflow-hidden glassmorphism text-white transition-all duration-300 border-2 border-gold/50 rounded-sm"
        >
          <span className="relative z-10">CHASE YOUR DREAM</span>
          <div className="absolute inset-0 w-full h-full bg-gold/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
        </motion.button>
        
        <p className="mt-12 font-anime text-sm tracking-[0.3em] uppercase text-gray-400">
          The sea belongs to those who dare.
        </p>
      </motion.div>
    </section>
  );
};

export default FinalSection;
