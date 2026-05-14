import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Tags, LayoutGrid, Headset } from 'lucide-react';

const FeatureStrip = () => {
  const features = [
    {
      title: "Premium Quality",
      subtitle: "World-class materials",
      icon: <Gem className="w-6 h-6 text-yellow-500" strokeWidth={1.5} />,
    },
    {
      title: "Affordable Pricing",
      subtitle: "Best market rates",
      icon: <Tags className="w-6 h-6 text-yellow-500" strokeWidth={1.5} />,
    },
    {
      title: "100+ Designs",
      subtitle: "Exclusive collections",
      icon: <LayoutGrid className="w-6 h-6 text-yellow-500" strokeWidth={1.5} />,
    },
    {
      title: "Expert Assistance",
      subtitle: "Dedicated support team",
      icon: <Headset className="w-6 h-6 text-yellow-500" strokeWidth={1.5} />,
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full z-20 -mt-24 md:-mt-32 lg:-mt-40 mb-12 px-4 md:px-10 lg:px-[120px]">
      <motion.div 
        className="w-full max-w-7xl mx-auto bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-center gap-4 p-6 md:p-8 group cursor-pointer relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:to-transparent transition-all duration-500"></div>
              
              <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.3)] transition-all duration-300">
                {feature.icon}
              </div>
              
              <div className="relative z-10 flex flex-col">
                <h3 className="text-white font-serif font-bold text-[15px] md:text-[17px] tracking-wide group-hover:text-yellow-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-white/60 text-xs md:text-sm font-medium mt-1">
                  {feature.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default FeatureStrip;
