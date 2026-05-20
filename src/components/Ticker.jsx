import React from 'react';

const items = [
  'PREMIUM TILES',
  'SANITARY WARE',
  'GRANITE & MARBLE',
  'CP FITTINGS',
  'HOME APPLIANCES',
  '15+ YEARS OF TRUST',
  'DIRECT FACTORY PRICING',
  'NO. 1 SHOWROOM IN MELUR',
];

const Ticker = () => {
  const content = [...items, ...items, ...items, ...items];

  return (
    <div className="relative w-full bg-stone-900 overflow-hidden py-4 md:py-5 my-4">
      {/* Gold top & bottom accent lines */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gold-gradient opacity-60" />
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-gradient opacity-60" />

      <div className="flex w-max animate-scroll-x">
        {content.map((item, i) => (
          <div key={i} className="flex items-center">
            <span
              className="text-sm md:text-base tracking-[0.2em] whitespace-nowrap uppercase font-display font-semibold text-gold-gradient"
            >
              {item}
            </span>
            <span className="mx-8 md:mx-10 text-gold-600/50">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                <polygon points="4,0 8,8 0,8" transform="rotate(0,4,4)" />
              </svg>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
