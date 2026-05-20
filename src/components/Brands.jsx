import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

const tilesBrands = [
  { name: 'Kajaria Ceramics', logo: '/logos/kajaria.png' },
  { name: 'Somany Ceramics',  logo: '/logos/somany.png' },
  { name: 'H & R Johnson',    logo: '/logos/hrjohnson.png' },
  { name: 'AGL Tiles',        logo: '/logos/agl.png' },
  { name: 'RAK Ceramics',     logo: '/logos/rak.png' },
  { name: 'Varmora',          logo: '/logos/varmora.png' },
  { name: 'Parryware',        logo: '/logos/parryware.png' },
  { name: 'Harsha Tiles',     logo: '/logos/harsha.png' },
  { name: 'Itaca',            logo: '/logos/itaca.png' },
  { name: 'Italake',          logo: '/logos/italake.png' },
  { name: 'Sun Core Tiles',   logo: '/logos/suncore.png' },
  { name: 'Millennium',       logo: '/logos/millennium.png' },
  { name: 'Silk Touch',       logo: '/logos/silktouch.png' },
  { name: 'Pupa',             logo: '/logos/pupa.png' },
  { name: 'QUTONE',           logo: '/logos/qutone.png' },
  { name: 'NITCO',            logo: '/logos/nitco.png' },
];

const applianceBrands = [
  { name: 'Franke',  logo: '/logos/franke.png' },
  { name: 'Faber',   logo: '/logos/faber.png' },
  { name: 'Faldu',   logo: '/logos/faldu.png' },
  { name: 'Kerovit', logo: '/logos/kerovit.png' },
];

const BrandCard = ({ name, logo, index }) => {
  const [err, setErr] = useState(false);
  return (
    <TiltCard intensity={12} lift={6}>
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 30, rotateX: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.04, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 700 }}
        className="rounded-xl border border-stone-100 shadow-depth hover:border-gold-200 h-20 overflow-hidden transition-all duration-300 cursor-pointer group"
      >
        {!err && logo ? (
          <img
            src={logo}
            alt={`${name} Logo`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
            onError={() => setErr(true)}
          />
        ) : (
          <div className="w-full h-full bg-white flex items-center justify-center">
            <span className="text-stone-700 font-bold text-xs tracking-wide text-center px-2">{name}</span>
          </div>
        )}
      </motion.div>
    </TiltCard>
  );
};

const SectionDivider = ({ title }) => (
  <div className="flex items-center gap-5 mb-8">
    <div className="w-8 h-0.5 bg-gold-gradient rounded-full" />
    <h3 className="font-display text-xl text-stone-800 whitespace-nowrap">{title}</h3>
    <div className="flex-1 h-px bg-stone-200" />
  </div>
);

const Brands = () => (
  <section id="brands" className="section-spacing bg-stone-50 border-t border-stone-100 relative overflow-hidden">
    {/* Background depth shapes */}
    <div className="absolute top-10 left-10 w-12 h-12 border border-gold-200/30 rounded-md animate-float-tile opacity-40 pointer-events-none" />
    <div className="absolute bottom-14 right-8 w-16 h-16 border border-gold-300/20 rounded-lg animate-float-tile-alt opacity-35 pointer-events-none" style={{ animationDelay: '1.8s' }} />
    {/* Top gold light cone */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-gold-100/15 to-transparent pointer-events-none rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

      {/* Header */}
      <ScrollReveal3D direction="up">
        <div className="text-center mb-16">
          <span className="section-label">Our Network</span>
          <h2 className="section-title mt-3 mb-4">Trusted Brands & Partnerships</h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="section-subtitle max-w-2xl mx-auto">
            Authorised dealers of India's leading national and international brands — ensuring premium quality,
            durability, and performance for every project.
          </p>
        </div>
      </ScrollReveal3D>

      {/* Tiles brands */}
      <ScrollReveal3D direction="up" delay={0.1}>
        <div className="mb-12">
          <SectionDivider title="Tiles & Sanitary Brands" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3 perspective-wrap">
            {tilesBrands.map((b, i) => (
              <BrandCard key={i} {...b} index={i} />
            ))}
          </div>
        </div>
      </ScrollReveal3D>

      {/* Appliance brands */}
      <ScrollReveal3D direction="up" delay={0.15}>
        <div>
          <SectionDivider title="Home Appliances Brands" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg perspective-wrap">
            {applianceBrands.map((b, i) => (
              <BrandCard key={i} {...b} index={i} />
            ))}
          </div>
        </div>
      </ScrollReveal3D>
    </div>
  </section>
);

export default Brands;
