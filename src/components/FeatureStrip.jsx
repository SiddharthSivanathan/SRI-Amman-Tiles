import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Tags, LayoutGrid, Headset } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

const features = [
  { title: 'Premium Quality',    subtitle: 'World-class materials',   icon: Gem },
  { title: 'Affordable Pricing', subtitle: 'Direct factory rates',    icon: Tags },
  { title: '100+ Designs',       subtitle: 'Exclusive collections',   icon: LayoutGrid },
  { title: 'Expert Assistance',  subtitle: 'Dedicated support team',  icon: Headset },
];

const FeatureStrip = () => (
  <section className="relative z-10 -mt-16 px-4 md:px-8 lg:px-16 mb-4">
    <ScrollReveal3D direction="up" delay={0.1}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 bg-white rounded-2xl shadow-card-lg border border-stone-100 overflow-hidden">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <TiltCard
              key={i}
              intensity={6}
              lift={4}
              className={`${i < features.length - 1 ? 'border-b sm:border-b-0 lg:border-r border-stone-100' : ''} ${i === 1 ? 'sm:border-r border-stone-100' : ''}`}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center gap-4 p-6 lg:p-8 cursor-default hover:bg-gold-50 transition-colors duration-300 h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0 group-hover:bg-gold-100 group-hover:border-gold-200 transition-all duration-300">
                  <Icon size={22} className="text-gold-600" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-sm md:text-base group-hover:text-gold-700 transition-colors duration-300">
                    {f.title}
                  </h3>
                  <p className="text-stone-400 text-xs md:text-sm mt-0.5 font-sans">{f.subtitle}</p>
                </div>
              </motion.div>
            </TiltCard>
          );
        })}
      </div>
    </ScrollReveal3D>
  </section>
);

export default FeatureStrip;
