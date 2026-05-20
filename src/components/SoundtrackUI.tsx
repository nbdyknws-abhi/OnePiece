import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

const tracks = [
  { title: "Missing Piece - John Michael Howell", url: "/music/missing_piece.m4a" },
  { title: "We Are! (Opening 1)", url: "/music/we_are.m4a" },
  { title: "Overtaken (Drums of Liberation)", url: "/music/overtaken.m4a" },
  { title: "To the Grand Line", url: "/music/grandline.m4a" },
  { title: "The Very, Very, Very Strongest", url: "/music/strongest.m4a" },
  { title: "Binks' Sake", url: "/music/binks.m4a" },
  { title: "Hope (Opening 20)", url: "/music/hope.m4a" },
  { title: "Fight Together (Opening 14)", url: "/music/fight_together.m4a" },
  { title: "We Go! (Opening 15)", url: "/music/we_go.m4a" },
  { title: "Brand New World (Opening 6)", url: "/music/brand_new_world.m4a" },
  { title: "Hard Knock Days (Opening 18)", url: "/music/hard_knock_days.m4a" },
  { title: "Over The Top (Opening 22)", url: "/music/over_the_top.m4a" },
  { title: "Paint (Opening 24)", url: "/music/paint.m4a" },
  { title: "Binks' Sake (Violin & Piano ver.)", url: "/music/binks_sake_violin.m4a" }
];

const SoundtrackUI: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      audioRef.current?.play().catch(console.error);
      setIsPlaying(true);
    }
  };
  
  const skipForward = () => {
    setTrackIndex((prev) => (prev + 1) % tracks.length);
  };
  
  const skipBack = () => {
    setTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = tracks[trackIndex].url;
      audioRef.current.volume = volume;
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [trackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <section className="py-24 bg-[#010610] relative overflow-hidden">
      {/* Background audio waves visual */}
      <div className="absolute inset-0 overflow-hidden opacity-10 flex flex-col justify-center gap-2 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div 
            key={i}
            className="h-1 bg-white w-full"
            animate={{ 
              opacity: isPlaying ? [0.1, 0.5, 0.1] : 0.1,
              scaleY: isPlaying ? [1, 3, 1] : 1 
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </div>

      <audio 
        ref={audioRef} 
        onEnded={skipForward} 
        preload="auto"
      />

      <div className="max-w-md mx-auto relative z-10 glassmorphism p-8 rounded-3xl border border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-black/40 backdrop-blur-md">
        <div className="text-center mb-8">
          <h2 className="font-anime text-sm tracking-widest text-gold uppercase mb-1">Den Den Mushi Broadcast</h2>
          <h3 className="font-pirate text-2xl font-bold text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">{tracks[trackIndex].title}</h3>
        </div>

        {/* Vinyl/Disc Record */}
        <div className="relative w-48 h-48 mx-auto mb-10">
          <motion.div 
            className="w-full h-full rounded-full border-4 border-gray-800 bg-black flex items-center justify-center relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.8)]"
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            {/* Center label */}
            <div className="w-16 h-16 rounded-full bg-crimson border-4 border-white flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white shadow-inner" />
            </div>
            {/* Vinyl grooves */}
            <div className="absolute inset-2 border border-gray-800 rounded-full opacity-50" />
            <div className="absolute inset-6 border border-gray-800 rounded-full opacity-50" />
            <div className="absolute inset-10 border border-gray-800 rounded-full opacity-50" />
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-6">
          <button onClick={skipBack} className="text-gray-400 hover:text-white transition-colors">
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-crimson flex items-center justify-center text-white hover:scale-105 transition-transform shadow-[0_0_20px_rgba(220,20,60,0.6)]"
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
          </button>
          
          <button onClick={skipForward} className="text-gray-400 hover:text-white transition-colors">
            <SkipForward size={28} />
          </button>
        </div>

        {/* Volume Control */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <Volume2 size={18} className="text-gray-400" />
          <div className="relative w-full h-1.5 bg-gray-800 rounded-full flex items-center">
            {/* Visual gradient fill */}
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold to-crimson shadow-[0_0_10px_rgba(255,215,0,0.5)] rounded-full pointer-events-none" 
              style={{ width: `${volume * 100}%` }}
            />
            {/* Invisible native range input for functionality */}
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoundtrackUI;
