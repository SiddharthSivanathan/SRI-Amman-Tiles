import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const LandingAnimation = ({ onComplete }) => {

  useEffect(() => {
    // Show company name, hold it, then trigger completion to reveal the main page
    const exitTimer = setTimeout(() => {
      onComplete();
    }, 3500); // 3.5 seconds total duration

    return () => clearTimeout(exitTimer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04060b] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(15px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-6">
          <motion.div 
            className="bg-white rounded-t-full rounded-b-sm overflow-hidden flex items-end justify-center shadow-[0_0_40px_rgba(255,255,255,0.15)]"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <img 
              src="/logo.png" 
              alt="Sri Amman Tiles Logo" 
              className="h-20 md:h-32 w-auto object-contain transform origin-bottom"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </motion.div>
          <div className="flex flex-col">
            <span className="text-4xl md:text-7xl font-bold font-['Cinzel',serif] text-white tracking-widest text-center md:text-left drop-shadow-2xl">
              SRI AMMAN
            </span>
            <span className="text-3xl md:text-6xl font-bold font-['Cinzel',serif] text-yellow-500 tracking-widest text-center md:text-left">
              TILES
            </span>
          </div>
        </div>
        
        <motion.div 
          className="h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "80%", opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
        />

        <motion.span 
          className="text-xs md:text-sm text-white/50 tracking-[0.5em] md:tracking-[0.8em] mt-6 uppercase font-medium"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          Premium Luxury Showroom
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

export default LandingAnimation;
