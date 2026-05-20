import React from 'react';
import { motion } from 'framer-motion';

const arcs = [
  { title: 'EAST BLUE', desc: 'The Beginning of the Legend' },
  { title: 'ALABASTA', desc: 'Sands of Rebellion' },
  { title: 'SKYPIEA', desc: 'The City of Gold' },
  { title: 'WATER 7 & ENIES LOBBY', desc: 'Declaration of War' },
  { title: 'THRILLER BARK', desc: 'Shadows in the Fog' },
  { title: 'MARINEFORD', desc: 'The Paramount War' },
  { title: 'FISH-MAN ISLAND', desc: 'Journey to the New World' },
  { title: 'DRESSROSA', desc: 'The Heavenly Demon' },
  { title: 'WHOLE CAKE ISLAND', desc: 'Tea Party in Yonko Territory' },
  { title: 'WANO COUNTRY', desc: 'Land of Samurai' },
  { title: 'EGGHEAD', desc: 'Island of the Future' },
  { title: 'ELBAPH', desc: 'Land of Giants' },
];

const JourneyTimeline: React.FC = () => {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
           style={{ backgroundImage: 'radial-gradient(#f5deb3 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="font-pirate text-5xl md:text-7xl text-center mb-24 text-gold drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]">THE JOURNEY</h2>

        <div className="relative">
          {/* Main Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-crimson to-transparent -translate-x-1/2" />

          {arcs.map((arc, idx) => (
            <motion.div 
              key={arc.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.6 }}
              className={`flex items-center justify-between mb-16 w-full ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}
            >
              <div className="w-5/12" />
              
              <div className="relative w-10 h-10 flex items-center justify-center z-10">
                <div className="w-4 h-4 rounded-full bg-crimson shadow-[0_0_15px_#dc143c]" />
              </div>

              <div className={`w-5/12 glassmorphism p-6 ${idx % 2 === 0 ? 'text-right' : 'text-left'} hover:border-gold/50 transition-colors duration-300`}>
                <h3 className="font-pirate text-2xl font-bold mb-2">{arc.title}</h3>
                <p className="text-gray-400 font-anime uppercase tracking-wider text-sm">{arc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneyTimeline;
