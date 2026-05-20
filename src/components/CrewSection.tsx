import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import luffyImg from '../luffy.png';
import zoroImg from '../zoro1.png';
import namiImg from '../nami.png';
import usoppImg from '../usopp.png';
import sanjiImg from '../sanji.png';
import chopperImg from '../chopper.png';
import robinImg from '../robin.png';
import frankyImg from '../franky.png';
import brookImg from '../brook.png';
import jimbeImg from '../jimbe.png';

const crewMembers = [
  { name: 'MONKEY D. LUFFY', role: 'Captain', bounty: '3,000,000,000', quote: '"I\'m gonna be King of the Pirates!"', color: 'from-red-500/20', fruit: 'Hito Hito no Mi, Model: Nika', haki: 'Conqueror, Armament, Observation', desc: 'The boy who ate the Gomu Gomu no Mi. He carries the will of Joy Boy and fights for absolute freedom on the seas. Captain of the Straw Hat Pirates.', image: luffyImg },
  { name: 'RORONOA ZORO', role: 'Swordsman', bounty: '1,111,000,000', quote: '"Nothing happened."', color: 'from-green-500/20', fruit: 'None', haki: 'Conqueror, Armament, Observation', desc: 'Master of the Three-Sword Style and Luffy\'s first mate. His ambition is to defeat Dracule Mihawk and become the world\'s strongest swordsman.', image: zoroImg },
  { name: 'NAMI', role: 'Navigator', bounty: '366,000,000', quote: '"I\'m the navigator of this ship!"', color: 'from-orange-500/20', fruit: 'None', haki: 'Observation (Latent)', desc: 'A brilliant cartographer and meteorologist. She dreams of drawing a complete map of the world and wields the weather-controlling Clima-Tact.', image: namiImg },
  { name: 'USOPP', role: 'Sniper', bounty: '500,000,000', quote: '"I am a brave warrior of the sea!"', color: 'from-yellow-600/20', fruit: 'None', haki: 'Observation', desc: 'A cowardly but resourceful marksman. Despite his fears, he steps up when his friends are in danger, aiming to become a brave warrior of the sea.', image: usoppImg },
  { name: 'SANJI', role: 'Cook', bounty: '1,032,000,000', quote: '"I\'ll never kick a woman."', color: 'from-yellow-400/20', fruit: 'None', haki: 'Armament, Observation', desc: 'A prince of the Vinsmoke family who defected to pursue his passion for cooking. He fights using only his legs to preserve his hands for culinary arts.', image: sanjiImg },
  { name: 'TONY TONY CHOPPER', role: 'Doctor', bounty: '1,000', quote: '"I\'m not a raccoon dog! I\'m a reindeer!"', color: 'from-pink-500/20', fruit: 'Hito Hito no Mi', haki: 'None', desc: 'A blue-nosed reindeer who ate the Human-Human Fruit. He is a brilliant doctor aiming to find a cure for every disease in the world.', image: chopperImg },
  { name: 'NICO ROBIN', role: 'Archaeologist', bounty: '930,000,000', quote: '"I want to live!"', color: 'from-purple-500/20', fruit: 'Hana Hana no Mi', haki: 'Armament, Observation', desc: 'The sole survivor of Ohara, capable of reading Poneglyphs. She searches for the Rio Poneglyph to uncover the world\'s true history.', image: robinImg },
  { name: 'FRANKY', role: 'Shipwright', bounty: '394,000,000', quote: '"SUUUUPER!"', color: 'from-cyan-500/20', fruit: 'None', haki: 'None', desc: 'A cyborg mechanic and builder of the Thousand Sunny. He dreams of creating a ship capable of sailing to the end of the world.', image: frankyImg },
  { name: 'BROOK', role: 'Musician', bounty: '383,000,000', quote: '"May I see your panties?"', color: 'from-gray-500/20', fruit: 'Yomi Yomi no Mi', haki: 'Armament, Observation', desc: 'A living skeleton who ate the Revive-Revive Fruit. He fights with a cane sword, plays soulful music, and wishes to reunite with the whale Laboon.', image: brookImg },
  { name: 'JINBE', role: 'Helmsman', bounty: '1,100,000,000', quote: '"I can\'t be intimidated by a mere Emperor of the sea!"', color: 'from-blue-500/20', fruit: 'None', haki: 'Armament, Observation', desc: 'A whale shark fish-man and former Warlord of the Sea. He is an unmatched master of Fish-Man Karate and a legendary helmsman.', image: jimbeImg }
];

type CrewMember = typeof crewMembers[0];

const CrewSection: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<CrewMember | null>(null);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (selectedMember) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedMember]);

  return (
    <section id="crew-section" className="py-32 px-4 md:px-12 bg-[#020c1b] relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center"
        >
          <h2 className="font-pirate text-5xl md:text-7xl text-crimson mb-4">THE CREW</h2>
          <p className="text-gray-400 font-anime text-xl tracking-widest uppercase">Those who share the dream</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {crewMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (idx % 5) * 0.1, duration: 0.6 }}
              onClick={() => setSelectedMember(member)}
              className={`relative group cursor-pointer h-64 md:h-80 manga-panel overflow-hidden border border-white/10`}
            >
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${member.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-parchment/5 mix-blend-overlay pointer-events-none" />
              <div className="absolute inset-0 p-4 flex flex-col justify-end z-20 transition-transform duration-500 group-hover:translate-y-[-5px]">
                <h3 className="font-pirate text-lg md:text-xl font-bold mb-1 leading-tight">{member.name.split(' ')[member.name.split(' ').length - 1]}</h3>
                <p className="text-crimson text-[10px] md:text-xs uppercase tracking-widest font-bold">{member.role}</p>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                  <p className="text-gold font-mono text-[10px] md:text-xs mb-1"><span className="text-gray-400">B</span> {member.bounty}</p>
                </div>
              </div>
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black via-black/40 to-transparent mix-blend-multiply z-10`} />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMember && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0a192f] border border-white/20 rounded-xl shadow-[0_0_50px_rgba(220,20,60,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-20 text-white/50 hover:text-white transition-colors hover:rotate-90 duration-300"
              >
                <X size={32} />
              </button>

              <div className="flex flex-col md:flex-row h-full min-h-[500px]">
                <div className={`w-full md:w-2/5 p-8 relative flex items-center justify-center min-h-[300px] overflow-hidden`}>
                   <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${selectedMember.image})` }} />
                   <div className={`absolute inset-0 bg-gradient-to-t from-[#0a192f] via-[#0a192f]/40 to-transparent`} />
                   <div className="absolute inset-0 bg-parchment/10 mix-blend-overlay pointer-events-none" />
                   <div className="relative z-10 text-center mt-auto pb-4">
                     <h3 className="font-pirate text-4xl md:text-5xl font-black mb-2 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                       {selectedMember.name}
                     </h3>
                     <p className="text-crimson font-anime uppercase tracking-[0.3em] font-bold drop-shadow-[0_2px_5px_rgba(0,0,0,1)]">
                       {selectedMember.role}
                     </p>
                   </div>
                </div>

                <div className="w-full md:w-3/5 p-6 md:p-12 flex flex-col justify-center relative bg-[#020c1b]/50">
                   <div className="mb-8">
                     <h4 className="text-gold font-mono text-2xl md:text-3xl font-bold mb-1 tracking-wider drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]">
                       <span className="text-gray-500 text-lg md:text-xl">B</span> {selectedMember.bounty}
                     </h4>
                     <p className="font-anime italic text-gray-400 text-base md:text-lg border-l-2 border-crimson pl-4 py-1 mt-4">
                       {selectedMember.quote}
                     </p>
                   </div>

                   <div className="space-y-6">
                     <p className="text-gray-300 font-anime text-base md:text-lg leading-relaxed">
                       {selectedMember.desc}
                     </p>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                       <div>
                         <p className="text-gray-500 uppercase tracking-widest text-xs mb-1 font-bold">Devil Fruit</p>
                         <p className="font-anime font-semibold text-white">{selectedMember.fruit}</p>
                       </div>
                       <div>
                         <p className="text-gray-500 uppercase tracking-widest text-xs mb-1 font-bold">Haki</p>
                         <p className="font-anime font-semibold text-white">{selectedMember.haki}</p>
                       </div>
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CrewSection;
