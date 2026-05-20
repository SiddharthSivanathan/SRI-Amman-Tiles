import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';
import { scrollTo } from '../hooks/useLenis';

const stats = [
  { number: '15+',   label: 'Years of Service' },
  { number: '100+',  label: 'Tile Designs' },
  { number: '1,000+', label: 'Orders Completed' },
  { number: '5,000+', label: 'Trusted Clients' },
];

const highlights = [
  'Started with a vision to eliminate long-distance travel for quality materials.',
  'Direct billing from factories ensuring the best pricing for our customers.',
  'A complete building solution under one roof.',
];

const WhoWeAre = () => (
  <section id="about" className="section-spacing bg-white relative overflow-hidden section-depth">
    {/* Background floating tile shapes */}
    <div className="absolute top-10 right-8 w-20 h-20 border border-gold-200/40 rounded-lg animate-float-tile opacity-60 pointer-events-none" />
    <div className="absolute top-28 right-16 w-10 h-10 border border-gold-300/25 rounded-md animate-float-tile-alt opacity-50 pointer-events-none" style={{ animationDelay: '2s' }} />
    <div className="absolute bottom-20 left-6 w-14 h-14 border border-stone-200/60 rounded-md animate-float-shape opacity-40 pointer-events-none" style={{ animationDelay: '1s' }} />
    <div className="absolute bottom-40 left-20 w-6 h-6 bg-gold-100/50 rounded animate-float-tile opacity-60 pointer-events-none" style={{ animationDelay: '3s' }} />

    <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Image – slides in from left with 3D depth */}
        <ScrollReveal3D direction="left" delay={0}>
          <div className="relative">
            {/* Main image with 3D tilt */}
            <TiltCard intensity={7} lift={12}>
              <div className="relative rounded-2xl overflow-hidden shadow-card-lg aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800"
                  alt="Sri Amman Tiles Showroom"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 glass-panel rounded-xl p-4">
                  {/* Top shimmer inside glass card */}
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold-300/60 to-transparent" />
                  <p className="font-display text-stone-900 text-lg font-semibold">SRI AMMAN TILES</p>
                  <p className="text-stone-500 text-xs mt-0.5 font-sans">Melur, Tamil Nadu – Est. 2009</p>
                </div>
              </div>
            </TiltCard>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotateY: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 800 }}
              className="absolute -top-6 -right-6 bg-stone-900 text-white rounded-2xl p-5 shadow-float hidden md:block gold-edge"
            >
              {/* Gold top-edge shimmer */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
              <div className="text-3xl font-display font-bold text-gold-400">15+</div>
              <div className="text-xs text-stone-400 mt-1 tracking-wide uppercase">Years of Trust</div>
            </motion.div>

            {/* Gold accent bar */}
            <div className="absolute -left-3 top-12 w-1 h-32 bg-gold-gradient rounded-full hidden lg:block" />
          </div>
        </ScrollReveal3D>

        {/* Content – slides in from right */}
        <ScrollReveal3D direction="right" delay={0.15}>
          <span className="section-label">Who We Are</span>

          <h2 className="section-title mt-3 mb-6">
            Melur's Most Trusted<br />
            <span className="text-gold-gradient">Building Materials Store</span>
          </h2>

          <p className="section-subtitle mb-8">
            Sri Amman Tiles is a trusted tiles and building materials showroom in Melur,
            serving customers across the region with premium tiles, granite, sanitary ware,
            and construction essentials — all at the best prices.
          </p>

          <ul className="space-y-4 mb-10">
            {highlights.map((h, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 30, rotateY: 8 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.13, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 600 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 size={20} className="text-gold-500 shrink-0 mt-0.5" />
                <span className="text-stone-600 text-sm md:text-base font-sans leading-relaxed">{h}</span>
              </motion.li>
            ))}
          </ul>

          <motion.button
            onClick={() => scrollTo('#contact')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-gold inline-flex"
          >
            Visit Our Showroom
            <ArrowRight size={16} />
          </motion.button>
        </ScrollReveal3D>
      </div>

      {/* Stats grid with staggered 3D zoom entrance */}
      <div className="mt-20 lg:mt-28 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 perspective-wrap">
        {stats.map((s, i) => (
          <TiltCard key={i} intensity={8} lift={8}>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 40, rotateX: 25 }}
              whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 800 }}
              className="group bg-white hover:bg-gold-50 border border-stone-100 hover:border-gold-200 rounded-2xl p-6 text-center transition-all duration-300 cursor-default shadow-depth relative overflow-hidden"
            >
              {/* Top shimmer — light source from above */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent group-hover:via-gold-400/70 transition-all duration-300" />
              <div className="text-3xl md:text-4xl font-display font-bold text-gold-600 mb-2">{s.number}</div>
              <div className="text-xs md:text-sm text-stone-500 uppercase tracking-widest font-medium">{s.label}</div>
            </motion.div>
          </TiltCard>
        ))}
      </div>
    </div>
  </section>
);

export default WhoWeAre;
