import React from 'react';
import {
  Grid3x3, Mountain, Bath,
  Zap, Droplets, Wrench,
  Palette, Lamp, DoorOpen
} from 'lucide-react';

const products = [
  {
    label: 'Tiles',
    icon: Grid3x3,
    img: 'https://images.unsplash.com/photo-1620641622503-1cf270fe86d7?auto=format&fit=crop&q=80&w=400',
    desc: 'Floor, Wall & Designer Tiles',
  },
  {
    label: 'Granite & Kadappa',
    icon: Mountain,
    img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=400',
    desc: 'Natural Stone Slabs',
  },
  {
    label: 'Sanitary Ware',
    icon: Bath,
    img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=400',
    desc: 'Premium Bathroom Fittings',
  },
  {
    label: 'Electrical',
    icon: Zap,
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400',
    desc: 'Switches, Wires & More',
  },
  {
    label: 'Plumbing',
    icon: Droplets,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
    desc: 'Pipes, Fittings & Tanks',
  },
  {
    label: 'Hardwares',
    icon: Wrench,
    img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400',
    desc: 'Tools & Construction Hardware',
  },
  {
    label: 'Paints',
    icon: Palette,
    img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=400',
    desc: 'Interior & Exterior Paints',
  },
  {
    label: 'Lights & Fixtures',
    icon: Lamp,
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=400',
    desc: 'LED, Decorative & Panel Lights',
  },
  {
    label: 'Doors & Wood',
    icon: DoorOpen,
    img: 'https://images.unsplash.com/photo-1558618047-f4e60cdc8d7c?auto=format&fit=crop&q=80&w=400',
    desc: 'Doors, Frames & Woodwork',
  },
];

const ProductCard = ({ label, icon: Icon, img, desc }) => (
  <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:border-white/30 transition-all duration-300 hover:-translate-y-2 group cursor-pointer backdrop-blur-sm">
    <div className="h-44 overflow-hidden relative">
      <img
        src={img}
        alt={label}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <div className="p-5 flex items-center space-x-4">
      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors duration-300">
        <Icon size={18} className="text-white transition-colors duration-300" />
      </div>
      <div>
        <h3 className="font-bold text-white text-base group-hover:text-white/80 transition-colors duration-200">{label}</h3>
        <p className="text-white/50 text-xs mt-0.5">{desc}</p>
      </div>
    </div>
  </div>
);

const Products = () => {
  return (
    <section id="products" className="py-20 lg:py-28 bg-transparent border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <p className="text-white/50 font-bold tracking-widest text-sm uppercase mb-2">What We Offer</p>
          <h2 
            className="text-3xl md:text-4xl font-medium tracking-tight text-transparent bg-clip-text inline-block"
            style={{ backgroundImage: 'linear-gradient(144.5deg, #FFFFFF 28%, rgba(0, 0, 0, 0) 115%)' }}
          >
            OUR PRODUCTS
          </h2>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-white/20 to-white/60 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.label} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
