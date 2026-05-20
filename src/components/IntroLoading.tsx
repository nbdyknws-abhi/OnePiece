import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import jollyRogerImg from '../jolly_roger.png';

const getTransparentJollyRoger = (imgUrl: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(imgUrl);
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      // Strip out black/very dark pixels (background)
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i+1];
        const b = data[i+2];
        // If pixel is black or very close to black
        if (r < 30 && g < 30 && b < 30) {
          data[i+3] = 0; // set alpha to transparent
        }
      }
      ctx.putImageData(imgData, 0, 0);
      resolve(canvas.toDataURL());
    };
    img.onerror = () => resolve(imgUrl);
    img.src = imgUrl;
  });
};

const IntroLoading: React.FC = () => {
  const [jollyRogerSrc, setJollyRogerSrc] = useState<string>('');

  useEffect(() => {
    getTransparentJollyRoger(jollyRogerImg).then(setJollyRogerSrc);
  }, []);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      {/* Background embers/particles */}
      <div className="absolute inset-0 bg-ocean-dark opacity-50"></div>
      
      {/* Heavy Ocean Ambience / Cinematic Visuals */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.2, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
      >
        <div className="w-full h-full bg-white mix-blend-overlay"></div> {/* Lightning flash */}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="z-10 text-center"
      >
        <h1 className="font-pirate text-4xl md:text-6xl text-white tracking-widest mb-8 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
          THE SEA CALLS THOSE WHO SEEK FREEDOM
        </h1>
        
        {/* Jolly Roger Silhouette */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 2, delay: 2, ease: "easeOut" }}
          className="relative w-64 h-64 mx-auto flex items-center justify-center"
        >
          {jollyRogerSrc && (
            <img 
              src={jollyRogerSrc} 
              alt="Jolly Roger Silhouette" 
              className="w-full h-full object-contain filter brightness-0 invert drop-shadow-[0_0_30px_rgba(255,255,255,0.7)]"
            />
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default IntroLoading;
