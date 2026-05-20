import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const categories = ['All', 'Floor Tiles', 'Wall Tiles', 'Bathroom Tiles', 'Kitchen Tiles', 'Granites', 'Home Appliances', 'Sanitary Wares'];

const galleryItems = [
  { id: 1,  title: 'Calacatta White Marble',    category: 'Floor Tiles',       image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&q=80&w=800' },
  { id: 5,  title: 'Herringbone Wood Finish',   category: 'Floor Tiles',       image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800' },
  { id: 9,  title: 'Classic Wood Effect',       category: 'Floor Tiles',       image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800' },
  { id: 10, title: 'Modern Hexagon Floor',      category: 'Floor Tiles',       image: 'https://images.unsplash.com/photo-1618220179428-22790b46a0eb?auto=format&fit=crop&q=80&w=800' },
  { id: 2,  title: 'Charcoal Slate',            category: 'Wall Tiles',        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
  { id: 11, title: 'Subway Tile White',         category: 'Wall Tiles',        image: 'https://images.unsplash.com/photo-1523688882641-9c6001099276?auto=format&fit=crop&q=80&w=800' },
  { id: 12, title: 'Emerald Green Gloss',       category: 'Wall Tiles',        image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800' },
  { id: 3,  title: 'Aqua Blue Mosaic',          category: 'Bathroom Tiles',    image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800' },
  { id: 13, title: 'Minimalist Grey Bathroom',  category: 'Bathroom Tiles',    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800' },
  { id: 14, title: 'Luxury Marble Shower',      category: 'Bathroom Tiles',    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800' },
  { id: 7,  title: 'Carrara Marble Backsplash', category: 'Kitchen Tiles',     image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800' },
  { id: 15, title: 'Geometric Kitchen Splash',  category: 'Kitchen Tiles',     image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=800' },
  { id: 4,  title: 'Matte Grey Granite',        category: 'Granites',          image: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&q=80&w=800' },
  { id: 8,  title: 'Polished Black Granite',    category: 'Granites',          image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800' },
  { id: 17, title: 'Pearl White Granite',       category: 'Granites',          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { id: 6,  title: 'Modern Smart Oven',         category: 'Home Appliances',   image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800' },
  { id: 19, title: 'Stainless Refrigerator',    category: 'Home Appliances',   image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=800' },
  { id: 22, title: 'Designer Wash Basin',       category: 'Sanitary Wares',    image: 'https://images.unsplash.com/photo-1604709177227-3977c7760971?auto=format&fit=crop&q=80&w=800' },
  { id: 23, title: 'Premium Bathtub',           category: 'Sanitary Wares',    image: 'https://images.unsplash.com/photo-1585058178125-9c9ddf177fc1?auto=format&fit=crop&q=80&w=800' },
  { id: 25, title: 'Luxury Shower Panel',       category: 'Sanitary Wares',    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800' },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((i) => i.category === activeCategory);

  return (
    <div className="bg-stone-50 min-h-screen">

      {/* Page hero */}
      <div className="relative h-44 md:h-60 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1620641622503-1cf270fe86d7?auto=format&fit=crop&q=80&w=1600"
          alt="Gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
          <span className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase mb-2">Showcase</span>
          <h1 className="font-display text-4xl md:text-5xl text-white">Our Collection</h1>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-gradient" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-12 md:py-16">

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-stone-900 text-white shadow-soft'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelected(item)}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer bg-stone-100 border border-stone-200 hover:border-gold-300 hover:shadow-card transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="inline-block px-2.5 py-1 bg-gold-500/20 border border-gold-500/40 text-gold-300 text-[10px] rounded-full mb-2 w-fit">
                    {item.category}
                  </span>
                  <h3 className="font-display text-white text-base font-medium">{item.title}</h3>
                  <div className="flex items-center gap-1.5 text-white/60 text-xs mt-2">
                    <ZoomIn size={13} />
                    <span>Preview</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-stone-900 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gold-gradient" />
          <h3 className="font-display text-2xl md:text-3xl text-white mb-4">Find the Perfect Match for Your Space</h3>
          <p className="text-stone-400 mb-8 max-w-lg mx-auto font-sans text-sm">
            Ready to transform your home? Visit our Melur showroom to experience our premium collection in person.
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-gold inline-flex"
          >
            Visit Our Showroom
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-stone-950/95 backdrop-blur-md p-4 md:p-8"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center max-w-4xl w-full"
            >
              <img
                src={selected.image}
                alt={selected.title}
                className="w-auto max-w-full max-h-[78vh] object-contain rounded-xl shadow-[0_0_60px_rgba(0,0,0,0.6)]"
              />
              <div className="mt-5 text-center">
                <span className="text-gold-400 text-xs uppercase tracking-[0.2em] font-bold">{selected.category}</span>
                <h3 className="font-display text-xl text-white mt-1">{selected.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
