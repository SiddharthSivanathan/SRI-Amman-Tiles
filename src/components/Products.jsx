import React from 'react';
import { motion } from 'framer-motion';
import { Grid3x3, Mountain, Bath, Zap, Droplets, Wrench, Palette, Lamp, DoorOpen, ArrowRight } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

const products = [
  { label: 'Tiles',             icon: Grid3x3, desc: 'Floor, Wall & Designer Tiles',   img: 'https://images.unsplash.com/photo-1620641622503-1cf270fe86d7?auto=format&fit=crop&q=80&w=500' },
  { label: 'Granite & Kadappa', icon: Mountain, desc: 'Natural Stone Slabs',            img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=500' },
  { label: 'Sanitary Ware',     icon: Bath,     desc: 'Premium Bathroom Fittings',      img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=500' },
  { label: 'Electrical',        icon: Zap,      desc: 'Switches, Wires & More',         img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=500' },
  { label: 'Plumbing',          icon: Droplets, desc: 'Pipes, Fittings & Tanks',        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=500' },
  { label: 'Hardware',          icon: Wrench,   desc: 'Tools & Construction Hardware',  img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=500' },
  { label: 'Paints',            icon: Palette,  desc: 'Interior & Exterior Paints',     img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=500' },
  { label: 'Lights & Fixtures', icon: Lamp,     desc: 'LED, Decorative & Panel Lights', img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=500' },
  { label: 'Doors & Wood',      icon: DoorOpen, desc: 'Doors, Frames & Woodwork',       img: 'https://images.unsplash.com/photo-1558618047-f4e60cdc8d7c?auto=format&fit=crop&q=80&w=500' },
];

const ProductCard = ({ label, icon: Icon, img, desc, index }) => (
  <TiltCard intensity={9} lift={10}>
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 26, scale: 0.84 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        delay: (index % 3) * 0.08 + Math.floor(index / 3) * 0.06,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformPerspective: 900 }}
      className="group card shadow-depth transition-all duration-400 cursor-pointer relative"
    >
      {/* Image */}
      <div className="h-44 overflow-hidden relative">
        <img
          src={img}
          alt={label}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          style={{ '--tw-scale-x': 1.08, '--tw-scale-y': 1.08 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Arrow badge */}
        <motion.div
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-gold-500 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-350 shadow-gold"
        >
          <ArrowRight size={14} className="text-white" />
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-5 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0 group-hover:bg-gold-100 transition-colors duration-300">
          <Icon size={18} className="text-gold-600" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="font-semibold text-stone-900 text-sm md:text-base">{label}</h3>
          <p className="text-stone-400 text-xs mt-0.5 font-sans">{desc}</p>
        </div>
      </div>

      {/* Gold bottom sweep */}
      <div className="h-0.5 w-0 group-hover:w-full bg-gold-gradient transition-all duration-450 ease-out" />
    </motion.div>
  </TiltCard>
);

const Products = () => (
  <section id="products" className="section-spacing bg-white relative overflow-hidden section-depth">
    {/* Floating tile shapes — background depth layer */}
    <div className="absolute top-16 right-8 w-14 h-14 border border-gold-200/35 rounded-md animate-float-tile opacity-50 pointer-events-none" />
    <div className="absolute bottom-20 left-6 w-10 h-10 border border-gold-300/25 rounded-sm animate-float-tile-alt opacity-40 pointer-events-none" style={{ animationDelay: '2.5s' }} />
    <div className="absolute top-1/2 left-3 w-7 h-7 bg-gold-100/40 rounded animate-float-shape opacity-50 pointer-events-none" style={{ animationDelay: '1s' }} />

    <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

      {/* Header */}
      <ScrollReveal3D direction="up">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <span className="section-label">What We Offer</span>
            <h2 className="section-title mt-2">Our Product Range</h2>
          </div>
          <div className="gold-line sm:mb-2" />
        </div>
      </ScrollReveal3D>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 perspective-wrap">
        {products.map((p, i) => (
          <ProductCard key={p.label} {...p} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Products;
