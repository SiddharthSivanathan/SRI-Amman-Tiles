import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Store } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

const branches = [
  {
    name:    'Melur Branch',
    address: 'Karungalakudi Rd, Melur, Madurai District, Tamil Nadu 625101',
    status:  'Now Open',
    active:  true,
    img:     'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&q=80&w=600',
    mapsUrl: 'https://maps.google.com/maps?q=Melur,+Tamil+Nadu+625101',
  },
  {
    name:    'Singamunari Branch',
    address: 'Singamunari, Sivagangai District, Tamil Nadu',
    status:  'Established',
    active:  false,
    img:     'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=600',
    mapsUrl: 'https://maps.google.com/maps?q=Singamunari,+Sivagangai',
  },
];

const OurBranches = () => (
  <section className="section-spacing bg-stone-900 text-white">
    <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

      {/* Header */}
      <ScrollReveal3D direction="up">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase">Our Locations</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white mt-3 mb-4 leading-tight">
            Explore Our Showrooms
          </h2>
          <div className="w-12 h-0.5 bg-gold-gradient rounded-full mx-auto" />
        </div>
      </ScrollReveal3D>

      {/* Branch cards */}
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto perspective-wrap">
        {branches.map((b, i) => (
          <TiltCard key={i} intensity={8} lift={12}>
            <motion.div
              initial={{ opacity: 0, y: 60, rotateX: 20, rotateY: i === 0 ? -8 : 8, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.18, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 900 }}
              className="group relative rounded-2xl overflow-hidden shadow-card-lg bg-stone-800 border border-stone-700 hover:border-gold-500/40 transition-all duration-500 h-full"
            >
              {/* Background image */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={b.img}
                  alt={b.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-800" />

                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    b.active
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : 'bg-stone-600/40 border-stone-500/40 text-stone-400'
                  }`}>
                    {b.active && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />}
                    {b.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                    <Store size={18} className="text-gold-400" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-white">{b.name}</h3>
                </div>

                <p className="text-stone-400 text-sm leading-relaxed flex items-start gap-2 mb-6 font-sans">
                  <MapPin size={14} className="text-stone-500 shrink-0 mt-0.5" />
                  {b.address}
                </p>

                {/* Gold sweep on hover */}
                <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-gold-gradient transition-all duration-500 ease-out" />

                <a
                  href={b.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-stone-700 hover:bg-gold-600 text-stone-300 hover:text-white border border-stone-600 hover:border-gold-600 font-semibold text-sm transition-all duration-300 group/btn"
                >
                  Get Directions
                  <Navigation size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          </TiltCard>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-center text-stone-500 text-sm mt-12 font-sans"
      >
        Serving customers across Melur & Sivagangai with premium tiles and complete building solutions.
      </motion.p>
    </div>
  </section>
);

export default OurBranches;
