import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';

const reviews = [
  { name: 'Thavasimuthu',       initials: 'T',  rating: 5, color: 'bg-blue-500',    text: 'Amazing collection of tiles! Absolutely loved the showroom experience. The variety and quality are unmatched in this region.' },
  { name: 'K. Subreem Khan',    initials: 'KS', rating: 5, color: 'bg-emerald-500', text: 'Customer support and staff performance is super. Very helpful and knowledgeable team. Highly recommended!' },
  { name: 'Sri Amman Granites', initials: 'SG', rating: 5, color: 'bg-purple-500',  text: 'Well experienced staff guided me to pick the perfect granite for my home. Excellent service and great prices.' },
  { name: 'Ramesh Kumar',       initials: 'RK', rating: 5, color: 'bg-gold-600',    text: 'Best tiles collection in Melur. Great prices and excellent quality. Will definitely visit again for my next project!' },
];

const StarRating = ({ count }) => (
  <div className="flex gap-0.5">
    {[...Array(count)].map((_, i) => (
      <Star key={i} size={14} className="text-gold-500 fill-gold-500" />
    ))}
  </div>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const Reviews = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [current]);

  const go = (dir) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + reviews.length) % reviews.length);
  };

  const variants = {
    enter:  (d) => ({
      opacity: 0,
      x: d > 0 ? 80 : -80,
      rotateY: d > 0 ? 15 : -15,
      scale: 0.92,
    }),
    center: {
      opacity: 1, x: 0, rotateY: 0, scale: 1,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (d) => ({
      opacity: 0,
      x: d > 0 ? -80 : 80,
      rotateY: d > 0 ? -10 : 10,
      scale: 0.93,
      transition: { duration: 0.4 },
    }),
  };

  const r = reviews[current];

  return (
    <section className="section-spacing bg-white relative overflow-hidden section-depth">
      {/* Background depth shapes */}
      <div className="absolute top-12 left-8 w-10 h-10 border border-gold-200/35 rounded-md animate-float-tile opacity-45 pointer-events-none" />
      <div className="absolute bottom-16 right-10 w-14 h-14 border border-gold-300/25 rounded-lg animate-float-tile-alt opacity-35 pointer-events-none" style={{ animationDelay: '2s' }} />
      {/* Radial depth spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-gradient-radial from-gold-50/30 to-transparent pointer-events-none blur-2xl" />

      <div className="max-w-5xl mx-auto px-5 md:px-10 lg:px-16">

        {/* Header */}
        <ScrollReveal3D direction="up">
          <div className="text-center mb-16">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title mt-3 mb-4">What Our Customers Say</h2>
            <div className="gold-line mx-auto" />
          </div>
        </ScrollReveal3D>

        {/* Card */}
        <div
          className="relative min-h-[270px] flex items-center perspective-wrap"
          style={{ perspective: '1200px' }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{ transformPerspective: 1200, willChange: 'transform, opacity' }}
              className="w-full"
            >
              <div className="bg-white border border-stone-100 rounded-2xl p-8 md:p-12 shadow-depth flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
                {/* Top shimmer */}
                <div className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent" />

                {/* Avatar */}
                <div className="flex flex-col items-center text-center md:w-40 shrink-0">
                  <motion.div
                    initial={{ scale: 0.5, rotateY: -20 }}
                    animate={{ scale: 1, rotateY: 0 }}
                    transition={{ delay: 0.2, type: 'spring', damping: 14 }}
                    style={{ transformPerspective: 600 }}
                    className={`${r.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white font-display text-xl font-bold mb-4 shadow-soft`}
                  >
                    {r.initials}
                  </motion.div>
                  <h4 className="font-semibold text-stone-900 text-sm mb-1.5">{r.name}</h4>
                  <StarRating count={r.rating} />
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px bg-stone-200 self-stretch" />

                {/* Text */}
                <div className="flex-1">
                  <Quote size={32} className="text-gold-200 mb-4" />
                  <p className="text-stone-600 text-lg font-serif leading-relaxed italic">"{r.text}"</p>
                  <div className="mt-5 flex items-center gap-2">
                    <GoogleIcon />
                    <span className="text-xs text-stone-400 font-medium">Google Review</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-5 mt-8">
          <motion.button
            onClick={() => go(-1)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full border border-stone-200 hover:border-gold-400 hover:bg-gold-50 text-stone-500 hover:text-gold-600 flex items-center justify-center transition-all duration-200"
          >
            <ChevronLeft size={18} />
          </motion.button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                animate={{ width: i === current ? 24 : 8, backgroundColor: i === current ? '#C09B52' : '#D6D3D1' }}
                className="h-2 rounded-full"
              />
            ))}
          </div>

          <motion.button
            onClick={() => go(1)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full border border-stone-200 hover:border-gold-400 hover:bg-gold-50 text-stone-500 hover:text-gold-600 flex items-center justify-center transition-all duration-200"
          >
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
