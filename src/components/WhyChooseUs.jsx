import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Gem, HeartHandshake, Zap, Trophy } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

const reasons = [
  { text: 'Complete building solution under one roof',         icon: ShieldCheck },
  { text: 'Warm welcoming of every customer',                 icon: HeartHandshake },
  { text: 'Clean and clear showroom display',                 icon: Gem },
  { text: 'Timely service and delivery',                      icon: Zap },
  { text: 'Futuristic designs at best rates',                 icon: Trophy },
  { text: 'Listening to the customers always',                icon: CheckCircle2 },
  { text: 'Well experienced & knowledgeable staff',           icon: CheckCircle2 },
  { text: 'Pleasant showroom experience',                     icon: HeartHandshake },
  { text: 'Excellent post-purchase customer support',         icon: ShieldCheck },
  { text: 'Ready to go beyond business for you',              icon: CheckCircle2 },
  { text: 'Direct factory billing for best prices',           icon: Gem },
  { text: 'Free consultation for design selection',           icon: CheckCircle2 },
  { text: 'Great value for money on every purchase',          icon: Trophy },
  { text: 'Labour arrangements available on request',         icon: ShieldCheck },
  { text: 'Free delivery service for local orders',           icon: Zap },
];

const WhyChooseUs = () => (
  <section className="section-spacing bg-cream bg-marble relative overflow-hidden">
    {/* Depth-layered floating tile shapes */}
    <div className="absolute top-12 left-10 w-16 h-16 border border-gold-300/25 rounded-lg animate-float-tile opacity-50 pointer-events-none" />
    <div className="absolute top-8 right-12 w-10 h-10 border border-gold-400/20 rounded-md animate-float-tile-alt opacity-40 pointer-events-none" style={{ animationDelay: '1.5s' }} />
    <div className="absolute top-[40%] left-4 w-8 h-8 border border-stone-300/40 rounded-sm animate-float-shape opacity-35 pointer-events-none" style={{ animationDelay: '3s' }} />
    <div className="absolute bottom-16 right-10 w-20 h-20 border border-gold-200/30 rounded-xl animate-float-tile-lg opacity-40 pointer-events-none" style={{ animationDelay: '0.8s' }} />
    <div className="absolute bottom-32 left-8 w-6 h-6 bg-gold-200/30 rounded animate-float-tile opacity-50 pointer-events-none" style={{ animationDelay: '2.2s' }} />
    {/* Depth light cone from top */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-gold-100/20 to-transparent pointer-events-none rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

      {/* Header */}
      <ScrollReveal3D direction="up" delay={0}>
        <div className="text-center mb-16">
          <span className="section-label">Our Commitment</span>
          <h2 className="section-title mt-3 mb-4">Why Choose Sri Amman Tiles?</h2>
          <div className="gold-line mx-auto mb-4" />
          <p className="section-subtitle max-w-xl mx-auto">
            We go beyond selling products — we deliver trust, quality, and lasting value with every project.
          </p>
        </div>
      </ScrollReveal3D>

      {/* Cards grid – each card is a 3D tilt with staggered entrance */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 perspective-wrap">
        {reasons.map((r, i) => {
          const Icon = r.icon;
          return (
            <TiltCard key={i} intensity={8} lift={6}>
              <motion.div
                initial={{ opacity: 0, y: 50, rotateX: 24, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  delay: (i % 3) * 0.07 + Math.floor(i / 3) * 0.05,
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformPerspective: 900 }}
                className="group bg-white hover:bg-gold-50 border border-stone-100 hover:border-gold-200 rounded-xl p-5 flex items-start gap-4 transition-all duration-300 cursor-default shadow-depth relative overflow-hidden h-full"
              >
                {/* Gold top shimmer — light from above */}
                <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent group-hover:via-gold-500/60 transition-all duration-400" />
                {/* Gold left accent */}
                <div className="absolute left-0 top-0 w-0.5 h-0 group-hover:h-full bg-gold-500 transition-all duration-500 rounded-r-full" />

                <div className="w-10 h-10 rounded-xl bg-stone-50 group-hover:bg-gold-100 border border-stone-100 group-hover:border-gold-200 flex items-center justify-center shrink-0 transition-all duration-300">
                  <Icon size={18} className="text-stone-400 group-hover:text-gold-600 transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <p className="text-stone-700 group-hover:text-stone-900 font-medium text-sm leading-relaxed mt-1 transition-colors duration-300">
                  {r.text}
                </p>
              </motion.div>
            </TiltCard>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
