import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, ExternalLink, X, Navigation, Compass, Info } from 'lucide-react';
import worldMapImg from '../world_map.png';

const WorldMapSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <section id="world-map" className="py-24 px-4 bg-[#0a1220] relative overflow-hidden border-b-8 border-black">
      {/* Decorative ocean grid elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-gold/40 rounded-full text-xs font-mono tracking-widest uppercase mb-4 bg-gold/10 text-gold">
            <Compass size={14} className="animate-spin-slow" /> Navigation Chart
          </div>
          <h2 className="font-pirate text-5xl md:text-7xl text-gold drop-shadow-[0_0_15px_rgba(255,215,0,0.2)] mb-4">
            GRAND LINE WORLD MAP
          </h2>
          <p className="text-gray-400 font-anime uppercase tracking-widest max-w-xl mx-auto text-xs md:text-sm">
            Explore the cartography of the pirate world. Trace the path of the Straw Hats and search every legendary island.
          </p>
        </motion.div>

        {/* Map Preview Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl mx-auto border-4 border-gold/30 bg-black/50 p-3 rounded-lg shadow-[0_0_30px_rgba(255,215,0,0.1)] group overflow-hidden"
        >
          {/* Glowing corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold z-20" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold z-20" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold z-20" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold z-20" />

          {/* Map Preview Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded">
            <img 
              src={worldMapImg} 
              alt="One Piece World Map Preview" 
              className="w-full h-full object-cover filter brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Dark wash overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-500 flex flex-col items-center justify-center p-6" />

            {/* Immersive CTA Content Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsOpen(true);
                  setIsLoading(true);
                }}
                className="px-6 py-4 bg-crimson hover:bg-red-600 text-white font-pirate text-xl md:text-2xl uppercase tracking-widest border-2 border-white shadow-[0_0_20px_rgba(220,20,60,0.5)] cursor-pointer flex items-center gap-3 transition-all duration-300 rounded"
              >
                <Map size={24} />
                Unroll Interactive Map
              </motion.div>

              <a 
                href="https://thelibraryofohara.com/onepieceworldmap/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-4 text-xs font-mono text-gold/80 hover:text-gold flex items-center gap-1.5 transition-colors group/link"
              >
                Open directly in new tab <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Informational Card */}
        <div className="mt-8 max-w-xl mx-auto flex items-start gap-3 bg-gold/5 border border-gold/15 p-4 rounded text-left text-xs md:text-sm text-gray-400 font-anime">
          <Info size={20} className="text-gold shrink-0 mt-0.5" />
          <p>
            Credits to <span className="text-gold font-bold">Artur from The Library of Ohara</span> for compiling this interactive maps project. The map contains custom routes, saga breakdowns, poneglyph locations, and granular neighborhood layouts.
          </p>
        </div>
      </div>

      {/* Interactive Map IFrame Fullscreen Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          >
            {/* Header controls bar */}
            <div className="bg-[#0c1626] border-b-2 border-gold/20 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Compass className="text-gold animate-spin-slow" size={24} />
                <div>
                  <h3 className="font-pirate text-xl text-gold leading-none">THE LIBRARY OF OHARA WORLD MAP</h3>
                  <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">Official Fan Project Webapp</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="https://thelibraryofohara.com/onepieceworldmap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 border border-gold/30 rounded text-xs font-mono text-gold hover:bg-gold/10 transition-all"
                >
                  Open Direct Site <ExternalLink size={12} />
                </a>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-gray-400 hover:text-white hover:scale-110 transition-transform"
                >
                  <X size={28} />
                </button>
              </div>
            </div>

            {/* Iframe Viewport Container */}
            <div className="flex-1 relative bg-black">
              {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20">
                  <div className="relative w-20 h-20 mb-4">
                    {/* Glowing outer ring spinner */}
                    <div className="absolute inset-0 border-4 border-transparent border-t-gold border-b-gold rounded-full animate-spin" />
                    {/* Compass Needle */}
                    <Navigation className="absolute inset-0 m-auto text-crimson animate-pulse" size={28} style={{ transform: 'rotate(45deg)' }} />
                  </div>
                  <h4 className="font-pirate text-lg text-gold uppercase tracking-widest animate-pulse">Unrolling Log Pose Charts...</h4>
                  <p className="font-mono text-[10px] text-gray-500 mt-1">Fetching Ohara Database Connection</p>
                </div>
              )}

              <iframe
                src="https://thelibraryofohara.com/onepieceworldmap/"
                title="Interactive One Piece World Map"
                className="w-full h-full border-none z-10"
                onLoad={() => setIsLoading(false)}
                allow="fullscreen"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default WorldMapSection;
