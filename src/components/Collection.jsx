import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';

const categories = [
  "All",
  "Floor Tiles",
  "Wall Tiles",
  "Bathroom Tiles",
  "Kitchen Tiles",
  "Granites",
  "Home Appliances",
  "Sanitary Wares"
];

const galleryItems = [
  // --- Floor Tiles ---
  {
    id: 1,
    title: "Calacatta White Marble",
    category: "Floor Tiles",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Herringbone Wood Finish",
    category: "Floor Tiles",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 9,
    title: "Classic Wood Effect",
    category: "Floor Tiles",
    image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 10,
    title: "Modern Hexagon Floor",
    category: "Floor Tiles",
    image: "https://images.unsplash.com/photo-1618220179428-22790b46a0eb?auto=format&fit=crop&q=80&w=800",
  },

  // --- Wall Tiles ---
  {
    id: 2,
    title: "Charcoal Slate",
    category: "Wall Tiles",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 11,
    title: "Subway Tile White",
    category: "Wall Tiles",
    image: "https://images.unsplash.com/photo-1523688882641-9c6001099276?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 12,
    title: "Emerald Green Gloss",
    category: "Wall Tiles",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800",
  },

  // --- Bathroom Tiles ---
  {
    id: 3,
    title: "Aqua Blue Mosaic",
    category: "Bathroom Tiles",
    image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 13,
    title: "Minimalist Grey Bathroom",
    category: "Bathroom Tiles",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 14,
    title: "Luxury Marble Shower",
    category: "Bathroom Tiles",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800",
  },

  // --- Kitchen Tiles ---
  {
    id: 7,
    title: "Carrara Marble Backsplash",
    category: "Kitchen Tiles",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 15,
    title: "Geometric Kitchen Splash",
    category: "Kitchen Tiles",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 16,
    title: "Terrazzo Counter & Wall",
    category: "Kitchen Tiles",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=800",
  },

  // --- Granites ---
  {
    id: 4,
    title: "Matte Grey Granite",
    category: "Granites",
    image: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 8,
    title: "Polished Black Granite",
    category: "Granites",
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 17,
    title: "Pearl White Granite Slab",
    category: "Granites",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 18,
    title: "Natural Stone Texture",
    category: "Granites",
    image: "https://images.unsplash.com/photo-1518342200257-2e1183188ff6?auto=format&fit=crop&q=80&w=800",
  },

  // --- Home Appliances ---
  {
    id: 6,
    title: "Modern Smart Oven",
    category: "Home Appliances",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 19,
    title: "Stainless Steel Refrigerator",
    category: "Home Appliances",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 20,
    title: "Built-in Microwave",
    category: "Home Appliances",
    image: "https://images.unsplash.com/photo-1584269600519-112d071b35e6?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 21,
    title: "Modern Electric Hob",
    category: "Home Appliances",
    image: "https://images.unsplash.com/photo-1556911261-6bd341186b2f?auto=format&fit=crop&q=80&w=800",
  },
  // --- Sanitary Wares ---
  {
    id: 22,
    title: "Designer Wash Basin",
    category: "Sanitary Wares",
    image: "https://images.unsplash.com/photo-1604709177227-3977c7760971?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 23,
    title: "Premium Bathtub",
    category: "Sanitary Wares",
    image: "https://images.unsplash.com/photo-1585058178125-9c9ddf177fc1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 24,
    title: "Modern Commode",
    category: "Sanitary Wares",
    image: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 25,
    title: "Luxury Shower Panel",
    category: "Sanitary Wares",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 26,
    title: "Elegant Faucet",
    category: "Sanitary Wares",
    image: "https://images.unsplash.com/photo-1584622781867-b50a049e2954?auto=format&fit=crop&q=80&w=800",
  }
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="min-h-screen pt-[40px] pb-20 lg:pb-32 bg-transparent relative overflow-hidden font-['Poppins',sans-serif]">
      {/* Decorative background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-600/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-yellow-500 font-medium tracking-[3px] uppercase text-sm mb-4"
          >
            Showcase
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-['Cinzel',serif] text-white tracking-wide mb-6"
          >
            Explore Our Collection
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
          >
            Discover premium tiles, granites, and home essentials for your dream space. Handpicked designs that redefine luxury and elegance.
          </motion.p>
        </div>

        {/* Category Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-yellow-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer bg-white/5 border border-white/10"
                onClick={() => setSelectedImage(item)}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 text-yellow-500 text-xs rounded-full mb-3 backdrop-blur-md">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-['Cinzel',serif] font-bold text-white mb-1">{item.title}</h3>
                    
                    <div className="flex items-center gap-2 text-white/70 text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <Search size={16} />
                      <span>Preview</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-xl text-center relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.3)]"
        >
          {/* Subtle accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
          
          <h3 className="text-2xl md:text-3xl font-['Cinzel',serif] font-bold text-white mb-4">
            Find the Perfect Match for Your Space
          </h3>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Ready to transform your home? Browse our full catalog or visit our Melur showroom to see these premium materials in person.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#products" className="w-full sm:w-auto px-8 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
              Explore Collection
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-full transition-all duration-300">
              Visit Our Showroom
            </a>
          </div>
        </motion.div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-lg p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-300 z-50"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title}
                className="w-auto max-w-full max-h-[80vh] object-contain rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              />
              <div className="mt-6 text-center">
                <span className="text-yellow-500 uppercase tracking-[2px] text-xs font-semibold mb-2 block">
                  {selectedImage.category}
                </span>
                <h3 className="text-2xl font-['Cinzel',serif] font-bold text-white">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
