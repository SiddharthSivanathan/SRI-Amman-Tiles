import React from 'react';

const Ticker = () => {
  const items = [
    "PREMIUM TILES",
    "SANITARY WARE",
    "GRANITE & MARBLE",
    "CP FITTINGS",
    "HOME APPLIANCES",
    "15+ YEARS OF TRUST",
    "DIRECT FACTORY PRICING",
    "NO. 1 SHOWROOM IN MELUR"
  ];

  // Duplicate items to ensure smooth continuous scrolling
  const tickerContent = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-black/40 backdrop-blur-md border-y border-white/10 py-4 md:py-5 overflow-hidden relative z-20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      {/* Subtle top/bottom glowing borders */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>

      <div className="flex w-max animate-scroll-x">
        {tickerContent.map((item, index) => (
          <div key={index} className="flex items-center">
            <span 
              className="text-xl md:text-2xl tracking-[0.15em] whitespace-nowrap uppercase bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(251,191,36,0.4)]"
              style={{ fontFamily: "'Cinzel', serif", fontWeight: '600' }}
            >
              {item}
            </span>
            <span className="mx-8 md:mx-12 text-amber-500/50 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="animate-pulse">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
