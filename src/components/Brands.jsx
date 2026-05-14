import React, { useState } from 'react';

const tilesBrands = [
  { name: "Kajaria Ceramics", logo: "/logos/kajaria.png" },
  { name: "Somany Ceramics", logo: "/logos/somany.png" },
  { name: "H & R Johnson", logo: "/logos/hrjohnson.png" },
  { name: "AGL Tiles", logo: "/logos/agl.png", wide: true },
  { name: "RAK Ceramics", logo: "/logos/rak.png" },
  { name: "Varmora", logo: "/logos/varmora.png" },
  { name: "Parryware", logo: "/logos/parryware.png" },
  { name: "Harsha Tiles", logo: "/logos/harsha.png" },
  { name: "Itaca", logo: "/logos/itaca.png" },
  { name: "Italake", logo: "/logos/italake.png" },
  { name: "Sun Core Tiles", logo: "/logos/suncore.png", wide: true },
  { name: "Millennium", logo: "/logos/millennium.png" },
  { name: "Silk Touch", logo: "/logos/silktouch.png" },
  { name: "Pupa", logo: "/logos/pupa.png" },
  { name: "QUTONE", logo: "/logos/qutone.png" },
  { name: "NITCO", logo: "/logos/nitco.png" },
];

const applianceBrands = [
  { name: "Franke", logo: "/logos/franke.png", wide: true },
  { name: "Faber", logo: "/logos/faber.png", wide: true },
  { name: "Faldu", logo: "/logos/faldu.png", wide: true },
  { name: "Kerovit", logo: "/logos/kerovit.png" },

];

const BrandCard = ({ name, logo }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="rounded-lg overflow-hidden flex items-center justify-center hover:shadow-md transition-all duration-300 h-24 w-full">
      {!imgError && logo ? (
        <img
          src={logo}
          alt={`${name} Logo`}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="text-gray-800 font-bold text-sm tracking-wide">
          {name}
        </span>
      )}
    </div>
  );
};

const Brands = () => {
  return (
    <section id="brands" className="py-24 lg:py-32 bg-transparent border-y border-white/5 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative">

        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
          <p className="text-white/50 font-bold tracking-widest text-sm uppercase mb-3">Our Network</p>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-white mb-6">
            Our Trusted Brands & Partnerships
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-8"></div>
          <p className="text-white/80 text-lg leading-relaxed bg-black/20 p-4 rounded-xl backdrop-blur-sm border border-white/10">
            We are proud to be authorized dealers of leading national and international brands, offering premium quality tiles, sanitaryware, and home appliances that ensure durability, style, and performance.
          </p>
        </div>

        {/* Tiles & Sanitary Brands */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-2xl font-serif text-white whitespace-nowrap">
              Tiles & Sanitary Brands
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-white/40 to-transparent"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {tilesBrands.map((brand, idx) => (
              <BrandCard key={idx} name={brand.name} logo={brand.logo} />
            ))}
          </div>
        </div>

        {/* Home Appliances Brands */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-2xl font-serif text-white whitespace-nowrap">
              Home Appliances Brands
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-white/40 to-transparent"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {applianceBrands.map((brand, idx) => (
              <BrandCard key={idx} name={brand.name} logo={brand.logo} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Brands;