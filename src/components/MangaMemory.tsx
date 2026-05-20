import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft, BookOpen } from 'lucide-react';

import promiseImg from '../promise.png';
import robinLobbyImg from '../robin_lobby.png';
import merryImg from '../merry.png';
import gear5Img from '../gear5.png';
import zoroImg from '../zoro.png';
import aceDeathImg from '../ace_death.png';
import namiHelpImg from '../nami_help.png';
import rogerLaughImg from '../roger_laugh.png';
import whitebeardDeathImg from '../whitebeard_death.png';
import crewCountImg from '../crew_count.png';
import hilulukImg from '../hiluluk.png';
import raizoSafeImg from '../raizo_safe.png';
import gear2Img from '../gear2.png';
import luffyPunchImg from '../luffy_punch.png';
import skySplitImg from '../sky_split.png';

const memories = [
  // The Main 4 visible in the grid
  {
    id: 1,
    title: "The Promise",
    subtitle: "Inherited Straw Hat",
    quote: "This hat is my gift to you. Return it to me when you've become a great pirate.",
    japaneseQuote: "…この帽子を お前に預ける",
    saga: "East Blue Saga",
    desc: "The foundational moment that set the entire story in motion. Shanks sacrifices his arm to save young Luffy from a Sea King, imparting the core values of friendship, sacrifice, and the romantic dream of absolute freedom. Handing over his prized straw hat creates an eternal bond of destiny.",
    image: promiseImg,
    clipPath: "polygon(0 0, 99% 1%, 98% 99%, 1% 100%)",
    colSpan: "md:col-span-2"
  },
  {
    id: 2,
    title: "I Want to Live!",
    subtitle: "Robin's Declaration",
    quote: "I want to live! Take me out to sea with you!",
    japaneseQuote: "生きたいっ!!!!",
    saga: "Water 7 / Enies Lobby Saga",
    desc: "Cornered by the World Government at the judicial island of Enies Lobby, Nico Robin believes her existence is a sin. In response, Luffy orders Sogeking to shoot down the government flag, declaring war on the entire world. Moved by this ultimate act of friendship, Robin finally breaks her silence in a tearful plea to live.",
    image: robinLobbyImg,
    clipPath: "polygon(1% 0, 100% 2%, 99% 100%, 0% 98%)",
    colSpan: "md:col-span-1"
  },
  {
    id: 3,
    title: "Farewell, Going Merry",
    subtitle: "A Crew Member's Funeral",
    quote: "Thank you for carrying us this far. I'm sorry I couldn't go all the way.",
    japaneseQuote: "みんな… ありがとう",
    saga: "Water 7 / Enies Lobby Saga",
    desc: "After sustaining fatal damage, the Going Merry sails one last time to rescue the Straw Hats from Enies Lobby. Broken beyond repair, the crew gathers for a Viking funeral at sea. In a supernatural phenomenon, the ship's Klabautermann speaks, thanking the crew for loving her, leaving the entire crew weeping in the snow.",
    image: merryImg,
    clipPath: "polygon(0% 1%, 99% 0, 100% 100%, 1% 99%)",
    colSpan: "md:col-span-1"
  },
  {
    id: 4,
    title: "Drums of Liberation",
    subtitle: "Joy Boy Returns",
    quote: "I feel like I can do anything now! My heart is pounding in a funny way!",
    japaneseQuote: "解放のドラム!",
    saga: "Wano Country Saga",
    desc: "Defeated and on the brink of death by Kaido, Luffy's heart beats to the legendary rhythm of the 'Drums of Liberation.' He awakens the true nature of his Devil Fruit: the mythical Zoan Hito Hito no Mi, Model: Nika. Embraced by ridiculous, physics-bending freedom, Luffy laughs hysterically as Joy Boy returns to free the world.",
    image: gear5Img,
    clipPath: "polygon(1% 1%, 100% 0, 99% 99%, 0% 100%)",
    colSpan: "md:col-span-2"
  },
  
  // The Hidden 11 accessible inside the reader modal
  {
    id: 5,
    title: "Nothing Happened",
    subtitle: "Zoro's Ultimate Sacrifice",
    quote: "Nothing... happened at all.",
    japaneseQuote: "なにも…!!! なかった...!!!",
    saga: "Thriller Bark Saga",
    desc: "After defeating Moria, Bartholomew Kuma appears to take Luffy's head. Zoro offers his own life instead. Kuma extracts all of Luffy's accumulated pain and fatigue into a giant bubble and forces Zoro to take it. Zoro survives, standing tall in a pool of his own blood, refusing to speak a word of his sacrifice to the crew.",
    image: zoroImg
  },
  {
    id: 6,
    title: "Thank You For Loving Me",
    subtitle: "Ace's Final Words",
    quote: "Thank you... for loving someone like me... who was good for nothing... with such bad blood...",
    japaneseQuote: "愛してくれて………ありがとう",
    saga: "Summit War Saga",
    desc: "Protecting Luffy from Admiral Akainu's magma fist, Portgas D. Ace is fatally pierced. In his final breath, Ace collapses into Luffy's arms. He sheds tears of gratitude, realizing he found the answer to his lifelong question: whether he deserved to be born, comforted by the love of his brother and crew.",
    image: aceDeathImg
  },
  {
    id: 7,
    title: "Luffy, Help Me...",
    subtitle: "Nami's Plea",
    quote: "Luffy... help me. - Of course I will!",
    japaneseQuote: "ルフィ…助けて…",
    saga: "East Blue Saga",
    desc: "Betrayed by Arlong and having her savings stolen by corrupt Marines, Nami breaks down in tears, stabbing her own Arlong tattoo. Luffy stops her hand, puts his treasured Straw Hat on her head, and screams to the heavens that he will crush Arlong. This represents the ultimate seal of trust.",
    image: namiHelpImg
  },
  {
    id: 8,
    title: "He Laughed",
    subtitle: "Roger Reaches Laugh Tale",
    quote: "Joy Boy, I... I wish I had been born in your era. What a funny story!",
    japaneseQuote: "ロジャーは笑っていた",
    saga: "Wano Country Saga (Roger Retro)",
    desc: "Reaching the final, hidden island of the Grand Line, Gol D. Roger and his crew discover the true history of the world and the treasure left by Joy Boy. Instead of reacting with solemnity, Roger breaks into hysterical laughter, naming the island 'Laugh Tale' and cementing the romantic spirit of the pirate era.",
    image: rogerLaughImg
  },
  {
    id: 9,
    title: "The One Piece Is Real!",
    subtitle: "Whitebeard's Legacy",
    quote: "The One Piece... is real!",
    japaneseQuote: "ひとつなぎの大秘宝は実在する!",
    saga: "Summit War Saga",
    desc: "Edward Newgate, the strongest man in the world, dies standing tall at Marineford. Even after taking 267 sword wounds, 152 gunshots, and 46 cannonballs, his back remains clean of any scars of retreat. With his last breath, he reignites the Great Pirate Era by declaring the reality of the One Piece.",
    image: whitebeardDeathImg
  },
  {
    id: 10,
    title: "I Still Have My Nakama!",
    subtitle: "Luffy's Recovery",
    quote: "I have my nakama! Zoro, Nami, Usopp, Sanji, Chopper, Robin, Franky, Brook!",
    japaneseQuote: "仲間がいるよ!!!",
    saga: "Summit War Saga",
    desc: "Drowning in grief and despair after losing his brother Ace, Luffy wakes up in Amazon Lily believing he has lost everything. Jinbe forcefully pulls him back to reality, reminding him not to focus on what he has lost, but to count what he still has. Luffy counts his fingers, realizing his crew is waiting for him.",
    image: crewCountImg
  },
  {
    id: 11,
    title: "When Do People Die?",
    subtitle: "Dr. Hiriluk's Philosophy",
    quote: "When do you think people die? ...It's when they are forgotten!",
    japaneseQuote: "人はいつ死ぬと思う？...人に忘れられた時さ！",
    saga: "Drum Island Saga",
    desc: "Facing execution by the tyrant Wapol, the terminally ill Dr. Hiluluk delivers his final philosophical declaration to Chopper and the kingdom. He drinks a poison potion, choosing to die on his own terms, leaving behind a legacy that eventually blooms into cherry blossom snow, curing the hearts of the island.",
    image: hilulukImg
  },
  {
    id: 12,
    title: "Raizo Is Safe!",
    subtitle: "The Loyalty of Zou",
    quote: "Raizo-dono... is safe!",
    japaneseQuote: "雷ぞう殿はご無事です！",
    saga: "Zou Saga",
    desc: "For days, the Mink Tribe of Zou suffers brutal torture and near-annihilation by Jack of the Beast Pirates, steadfastly claiming they know nothing of a samurai named Raizo. Once Jack leaves and the Straw Hats arrive, the Minks bow and weep with joy, revealing they hid Raizo all along to protect their ancient covenant.",
    image: raizoSafeImg
  },
  {
    id: 13,
    title: "Gear Second",
    subtitle: "Luffy's Evolution",
    quote: "I can't let any of them die. You won't be able to keep up with me anymore.",
    japaneseQuote: "ギア… セカンド！",
    saga: "Water 7 / Enies Lobby Saga",
    desc: "Realizing he needs to become stronger to protect his friends from the World Government, Luffy invents a new technique. By pumping blood through his legs to speed up blood flow, he turns his skin pink and steam rises from his body. With overwhelming speed and power, he completely outclasses CP9's Blueno.",
    image: gear2Img
  },
  {
    id: 14,
    title: "The Fist of Retribution",
    subtitle: "Punching a Celestial Dragon",
    quote: "Hachin... I'm sorry. I promised not to do it, but...",
    japaneseQuote: "天竜人ぶっ飛ばし",
    saga: "Sabaody Archipelago Saga",
    desc: "At the human auction house, the Celestial Dragon Saint Charlos shoots Hatchan and laughs. Despite warnings that attacking a World Noble will summon a Navy Admiral, Luffy walks up the stairs in absolute silence and delivers a devastating, raw punch that blows Charlos away, shattering the world's taboos.",
    image: luffyPunchImg
  },
  {
    id: 15,
    title: "Clash of the Emperors",
    subtitle: "Shanks vs Whitebeard",
    quote: "I came to stop this era from running wild!",
    japaneseQuote: "天が割れる！",
    saga: "Summit War Saga (Prelude)",
    desc: "Shanks boards Whitebeard's massive ship to warn him against letting Ace chase Blackbeard. When talks break down, they draw their weapons. The sheer force of their conqueror's haki clashing splits the clouds and the heavens themselves in half, demonstrating the god-like power of the Yonko.",
    image: skySplitImg
  }
];

const MangaMemory: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Handle keyboard arrow keys inside reader modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev !== null ? (prev + 1) % memories.length : 0));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev !== null ? (prev - 1 + memories.length) % memories.length : 0));
  };

  return (
    <section id="memories-section" className="py-24 bg-[#eae6df] text-black overflow-hidden relative border-t-8 border-b-8 border-black">
      {/* Newspaper/Manga print textures */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/5 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMyIvPjwvc3ZnPg==')] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 relative"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-black rounded-full text-xs font-mono tracking-widest uppercase mb-4 bg-black text-white">
            <BookOpen size={14} /> Interactive Panels
          </div>
          <h2 className="font-pirate text-5xl md:text-8xl font-black mb-4 tracking-tight">MEMORIES OF THE SEA</h2>
          <p className="font-anime text-gray-700 max-w-xl mx-auto text-base md:text-lg tracking-widest uppercase">Click any panel to enter the Manga Reader Experience</p>
        </motion.div>

        {/* Manga Panel Grid (renders only the first 4 main panels) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[380px]">
          {memories.slice(0, 4).map((memory, idx) => (
            <motion.div 
              key={memory.id}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => setActiveIndex(idx)}
              className={`${memory.colSpan} relative bg-black border-4 border-black overflow-hidden group cursor-pointer shadow-[10px_10px_0_rgba(0,0,0,1)] hover:shadow-[5px_5px_0_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all duration-300`}
              style={{ clipPath: memory.clipPath }}
            >
              {/* Manga Panel Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center filter grayscale contrast-125 brightness-95 group-hover:scale-105 group-hover:filter group-hover:grayscale-0 transition-all duration-700"
                style={{ backgroundImage: `url(${memory.image})` }}
              />

              {/* Ink Wash Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

              {/* Dramatic Action Lines / Border effects */}
              <div className="absolute inset-0 border-[16px] border-transparent group-hover:border-black/10 transition-colors pointer-events-none z-10" />

              <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
                <span className="text-gold font-mono text-xs tracking-wider uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mb-1">
                  {memory.saga}
                </span>
                <h3 className="text-white font-pirate text-3xl md:text-4xl font-black uppercase tracking-wide leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,1)] mb-2">
                  {memory.title}
                </h3>
                <p className="text-gray-300 font-anime text-xs italic opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 line-clamp-1 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                  {memory.quote}
                </p>
              </div>

              {/* Classic Manga Page Corner Tag */}
              <div className="absolute top-4 right-4 bg-black text-white px-2 py-1 font-mono text-[10px] border border-white/20 uppercase tracking-widest z-20">
                Ch. {memory.id * 12 + 8}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Interactive Manga Reader Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-5xl h-full max-h-[85vh] bg-[#faf8f5] border-8 border-black shadow-[15px_15px_0_rgba(220,20,60,1)] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top controls header */}
              <div className="flex items-center justify-between border-b-4 border-black p-4 bg-white">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-widest px-2 py-0.5 border border-black bg-black text-white font-bold">
                    VOL. {memories[activeIndex].id}
                  </span>
                  <span className="font-mono text-xs text-gray-500 hidden sm:inline">
                    Interactive Manga Reader
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handlePrev}
                    className="p-1 hover:bg-black/10 border border-black rounded transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <span className="font-mono text-xs font-bold select-none">
                    {activeIndex + 1} / {memories.length}
                  </span>
                  <button 
                    onClick={handleNext}
                    className="p-1 hover:bg-black/10 border border-black rounded transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                  
                  <button 
                    onClick={() => setActiveIndex(null)}
                    className="ml-4 text-black hover:scale-110 transition-transform"
                  >
                    <X size={28} />
                  </button>
                </div>
              </div>

              {/* Reader Body content */}
              <div className="flex-1 flex flex-col md:flex-row overflow-y-auto">
                {/* Visual Manga Art Left Side */}
                <div className="w-full md:w-1/2 relative bg-black border-b-4 md:border-b-0 md:border-r-4 border-black min-h-[350px] md:min-h-[450px]">
                  <img 
                    src={memories[activeIndex].image} 
                    alt={memories[activeIndex].title}
                    className="absolute inset-0 w-full h-full object-contain filter contrast-125 brightness-105 z-10 p-4"
                  />
                  {/* Screentone effect overlay */}
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] pointer-events-none z-20" />
                </div>

                {/* Lore / Quote Details Right Side */}
                <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between bg-[#eae6df]">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-crimson font-bold">
                      {memories[activeIndex].saga}
                    </span>
                    <h3 className="font-pirate text-4xl md:text-5xl font-black uppercase text-black leading-none mt-2">
                      {memories[activeIndex].title}
                    </h3>
                    <h4 className="font-anime text-sm text-gray-500 uppercase tracking-widest mt-1 mb-6">
                      {memories[activeIndex].subtitle || "Epic Moment"}
                    </h4>

                    {/* Massive Japanese/English Quote */}
                    <div className="relative mb-8 bg-white border-4 border-black p-6 shadow-[5px_5px_0_rgba(0,0,0,1)]">
                      <div className="absolute -top-3 left-4 bg-black text-white px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest">
                        Iconic Line
                      </div>
                      <p className="font-pirate text-xl md:text-2xl italic text-black leading-relaxed mb-4">
                        {memories[activeIndex].quote}
                      </p>
                      {memories[activeIndex].japaneseQuote && (
                        <p className="font-anime text-right text-crimson/80 text-xl font-bold tracking-widest">
                          {memories[activeIndex].japaneseQuote}
                        </p>
                      )}
                    </div>

                    <p className="text-gray-800 font-anime text-sm md:text-base leading-relaxed">
                      {memories[activeIndex].desc}
                    </p>
                  </div>

                  {/* Guide tip footer */}
                  <div className="mt-8 pt-4 border-t border-black/10 flex justify-between items-center text-xs font-mono text-gray-500">
                    <span>Use Left/Right arrow keys</span>
                    <span>© Eiichiro Oda / Shueisha</span>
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

export default MangaMemory;
