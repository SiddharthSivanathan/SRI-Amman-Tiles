import React from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Web3Hero = () => {
  return (
    <div className="relative min-h-[calc(100vh-80px)] bg-transparent w-full overflow-hidden font-['General_Sans',sans-serif]">
      {/* Global background handles video and overlay now */}

      {/* Floating Decorative Tiles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none hidden md:block">
        <motion.div
          animate={{ y: [-20, 20], rotate: [10, 25, 10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] md:left-[15%] w-24 md:w-32 h-24 md:h-32 bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl backdrop-blur-lg shadow-[0_0_30px_rgba(255,255,255,0.05)]"
        />
        <motion.div
          animate={{ y: [20, -20], rotate: [-15, -30, -15] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] right-[10%] md:right-[15%] w-32 md:w-48 h-32 md:h-48 bg-gradient-to-tr from-white/10 to-white/5 border border-white/20 rounded-3xl backdrop-blur-lg shadow-[0_0_40px_rgba(255,255,255,0.03)]"
        />
        <motion.div
          animate={{ y: [-15, 15], x: [-10, 10], rotate: [45, 60, 45] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[30%] right-[20%] md:right-[25%] w-16 md:w-20 h-16 md:h-20 bg-gradient-to-br from-yellow-500/20 to-transparent border border-yellow-500/30 rounded-xl backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.15)]"
        />
        <motion.div
          animate={{ y: [15, -15], x: [10, -10], rotate: [-45, -30, -45] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[35%] left-[20%] md:left-[25%] w-16 md:w-20 h-16 md:h-20 bg-gradient-to-bl from-blue-500/20 to-transparent border border-blue-500/30 rounded-xl backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.15)]"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col min-h-[calc(100vh-80px)]">

        {/* Navbar removed and moved to TopNav.jsx */}
        {/* Hero Content */}
        <main className="flex-1 flex flex-col items-center justify-center pb-[120px] md:pb-[160px] px-6 text-center">

          <div className="flex flex-col items-center gap-[40px] w-full max-w-[800px]">

            {/* Badge */}
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-[20px] px-4 py-2 backdrop-blur-sm">
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <span className="text-[13px] font-medium">
                <span className="text-white/60">No: 1 </span>
                <span className="text-white">Tiles Store in Melur</span>
              </span>
            </div>

            {/* Heading and Subtitle Group */}
            <div className="flex flex-col items-center gap-[24px]">
              {/* Heading */}
              <h1
                className="max-w-[800px] text-[36px] md:text-[56px] font-['Cinzel',serif] font-bold leading-[1.2] tracking-[2px] capitalize text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(144.5deg, #FFFFFF 28%, rgba(0, 0, 0, 0) 115%)'
                }}
              >
                Premium Tiles
              </h1>

              {/* Subtitle */}
              <p className="max-w-[680px] text-[15px] font-normal text-white/70 leading-relaxed">
                Futuristic designs for your dream project. Elevate your space with our world-class collections.
              </p>
            </div>

            {/* Hero CTA Button */}
            <button className="relative group rounded-full p-[0.6px] bg-white/30 overflow-hidden mt-2">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[10px] bg-white/80 blur-md rounded-full"></div>
              <div className="relative bg-white rounded-full px-[29px] py-[11px] shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                <span className="text-black text-[14px] font-medium">Explore Products</span>
              </div>
            </button>

          </div>
        </main>

      </div>
    </div>
  );
};

export default Web3Hero;
