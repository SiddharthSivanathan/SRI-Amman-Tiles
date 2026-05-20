import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import { scrollTo } from '../hooks/useLenis';

const Web3Hero = ({ setActivePage }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // ─── Room-entry zoom: image grows as you scroll forward "into" the room ───
  const rawScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.9]);
  const imgScale = useSpring(rawScale, { stiffness: 60, damping: 25 });

  // Overlay gets darker – like entering a dim interior
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.75], [0.38, 0.96]);

  // White bloom at the very bottom of hero – smooth transition to next section
  const bloomOpacity = useTransform(scrollYProgress, [0.55, 0.9], [0, 1]);

  // Content exits upward as image zooms in
  const contentOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const contentY       = useTransform(scrollYProgress, [0, 0.45], ['0px', '-70px']);
  const contentScale   = useTransform(scrollYProgress, [0, 0.35], [1, 1.08]);

  // Stats & scroll cue fade just before content
  const statsOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  // Floating tile shape parallax (each at different depth/speed)
  const shape1Y = useTransform(scrollYProgress, [0, 1], ['0px', '-200px']);
  const shape2Y = useTransform(scrollYProgress, [0, 1], ['0px', '-110px']);
  const shape3Y = useTransform(scrollYProgress, [0, 1], ['0px', '-270px']);
  const shape4Y = useTransform(scrollYProgress, [0, 1], ['0px', '-160px']);

  const goGallery = () => {
    setActivePage('gallery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goContact = () => scrollTo('#contact');
  const goDown    = () => scrollTo(window.innerHeight);

  return (
    <section
      ref={ref}
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
      style={{ perspective: '1px', transformStyle: 'preserve-3d' }}
    >
      {/* ── Room image (zooms in on scroll) ── */}
      <motion.div
        style={{ scale: imgScale }}
        className="absolute inset-0 w-full h-full origin-center will-change-transform"
      >
        <img
          src="https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=85&w=2400"
          alt="Premium interior with tiles"
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
      </motion.div>

      {/* ── Darkness overlay (deepens as you enter) ── */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-stone-950 pointer-events-none"
      />

      {/* ── Gold edge vignette (sides) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 55%, rgba(10,8,6,0.55) 100%)',
        }}
      />

      {/* ── Floating 3D tile shapes — desktop only (hidden on mobile to avoid clutter) ── */}
      <motion.div
        style={{ y: shape1Y, opacity: contentOpacity }}
        className="absolute top-[15%] left-[6%] z-10 pointer-events-none hidden md:block"
      >
        <div className="w-16 h-16 border-2 border-white/20 rotate-45 bg-white/5 backdrop-blur-[2px] rounded-md shadow-[0_8px_32px_rgba(192,155,82,0.18)] animate-float-tile" />
      </motion.div>

      <motion.div
        style={{ y: shape2Y, opacity: contentOpacity }}
        className="absolute top-[22%] right-[9%] z-10 pointer-events-none hidden md:block"
      >
        <div className="w-8 h-8 border border-gold-400/35 rotate-45 bg-gold-400/8 rounded-sm animate-float-tile-alt" style={{ animationDelay: '1.2s' }} />
      </motion.div>

      <motion.div
        style={{ y: shape3Y, opacity: contentOpacity }}
        className="absolute bottom-[28%] left-[12%] z-10 pointer-events-none hidden md:block"
      >
        <div className="w-12 h-12 border border-white/15 rotate-45 bg-white/4 rounded-sm animate-float-tile" style={{ animationDelay: '2s' }} />
      </motion.div>

      <motion.div
        style={{ y: shape4Y, opacity: contentOpacity }}
        className="absolute bottom-[32%] right-[7%] z-10 pointer-events-none hidden md:block"
      >
        <div className="w-10 h-10 border-2 border-gold-300/25 rotate-45 bg-gold-300/6 rounded-sm shadow-[0_4px_20px_rgba(192,155,82,0.15)] animate-float-tile-alt" style={{ animationDelay: '0.7s' }} />
      </motion.div>

      <motion.div
        style={{ y: shape2Y, opacity: contentOpacity }}
        className="absolute top-[50%] left-[4%] z-10 pointer-events-none hidden md:flex flex-col gap-3"
      >
        <div className="w-3 h-3 border border-gold-400/30 rotate-45" />
        <div className="w-2 h-2 bg-gold-400/20 rotate-45 ml-2" />
      </motion.div>

      {/* ── White bloom – bleeds in from bottom, transitions to next section ── */}
      <motion.div
        style={{ opacity: bloomOpacity }}
        className="absolute bottom-0 left-0 right-0 h-56 pointer-events-none"
        style2={{ background: 'linear-gradient(to top, #FAFAF9 0%, transparent 100%)' }}
      >
        <div className="w-full h-full bg-gradient-to-t from-stone-50 to-transparent" />
      </motion.div>

      {/* ── Main content (floats away as you zoom in) ── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY, scale: contentScale }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5 will-change-transform"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 800 }}
          className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-4 md:mb-8 shadow-[0_0_30px_rgba(192,155,82,0.15)]"
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={11} className="text-gold-400 fill-gold-400" />
            ))}
          </div>
          <span className="text-white/90 text-[10px] md:text-xs font-semibold tracking-widest uppercase">
            No. 1 Tiles Showroom in Melur
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50, rotateX: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1200 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white leading-[1.07] mb-3 md:mb-6 max-w-5xl tracking-tight"
        >
          Step Inside
          <br />
          <span className="text-gold-gradient italic">Your Dream Space</span>
        </motion.h1>

        {/* Subheading — hidden on small mobile to prevent overlap */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="hidden sm:block text-white/65 text-base md:text-xl font-serif max-w-lg mb-7 md:mb-11 leading-relaxed"
        >
          Melur's most trusted showroom for premium tiles, granite & building materials.
          Serving 5,000+ happy customers for 15+ years.
        </motion.p>

        {/* Mobile-only short tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="sm:hidden text-white/60 text-sm font-serif mb-6 leading-relaxed text-center"
        >
          Premium tiles & building materials · Melur
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center gap-3 md:gap-4"
        >
          <motion.button
            onClick={goGallery}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-gold text-sm md:text-base px-7 md:px-9 py-3 md:py-4"
          >
            Explore Collection
            <ArrowRight size={16} />
          </motion.button>

          <motion.button
            onClick={goContact}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 text-white/85 hover:text-white border border-white/30 hover:border-white/60 px-7 md:px-9 py-3 md:py-4 rounded-full text-sm md:text-base font-semibold transition-all duration-300 backdrop-blur-sm"
          >
            Visit Showroom
          </motion.button>
        </motion.div>
      </motion.div>

      {/* ── Stats strip ── */}
      <motion.div
        style={{ opacity: statsOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6 sm:gap-10 md:gap-16"
      >
        {[
          { num: '15+',   label: 'Years' },
          { num: '100+',  label: 'Designs' },
          { num: '5,000+', label: 'Clients' },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 + i * 0.1 }}
            className="text-center"
          >
            <div className="text-xl sm:text-2xl md:text-3xl font-display text-white font-bold">{s.num}</div>
            <div className="text-white/45 text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.button
        onClick={goDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ opacity: statsOpacity }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Web3Hero;
