import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, MapPin } from 'lucide-react';

const fadeUp = {
  hidden:   { opacity: 0, y: 40 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const About = () => (
  <div className="bg-stone-50 min-h-screen">

    {/* Hero banner */}
    <div className="relative h-56 md:h-72 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&q=80&w=1600"
        alt="About Sri Amman Tiles"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-stone-900/60" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
        <span className="text-xs font-bold tracking-[0.3em] text-gold-400 uppercase mb-3">Our Story</span>
        <h1 className="font-display text-4xl md:text-5xl text-white">About Sri Amman Tiles</h1>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-gradient" />
    </div>

    <div className="max-w-5xl mx-auto px-5 md:px-10 lg:px-16 py-16 md:py-24">

      {/* Company description */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-20"
      >
        <span className="section-label">Who We Are</span>
        <h2 className="section-title mt-3 mb-8 max-w-3xl">
          Redefining Spaces With<br />
          <span className="text-gold-gradient">Uncompromising Quality</span>
        </h2>

        <div className="space-y-5 text-stone-600 font-serif text-base md:text-lg leading-relaxed">
          <p>
            Founded with a vision to redefine architectural beauty, <strong className="text-stone-900 font-semibold">Sri Amman Tiles</strong> has grown
            into one of the most trusted destinations for premium tiles, granites, sanitary wares, and building
            materials in Melur and the surrounding regions.
          </p>
          <p>
            With two well-established showrooms in different locations, we proudly serve a wide range of residential
            and commercial customers with excellence, reliability, and unmatched product quality.
          </p>
          <p>
            We believe every space deserves a perfect balance of luxury, durability, and timeless elegance.
            Our carefully curated collections feature modern, classic, and contemporary designs that suit every
            style and budget.
          </p>
          <p>
            At Sri Amman Tiles, we are not just selling products — we are delivering trust, quality, innovation,
            and lasting value for every project we serve.
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-3 gap-4 md:gap-8 mb-20"
      >
        {[
          { icon: Award, num: '15+', label: 'Years in Business' },
          { icon: Users, num: '5,000+', label: 'Happy Clients' },
          { icon: MapPin, num: '2',    label: 'Showroom Locations' },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white rounded-2xl border border-stone-100 shadow-soft p-6 text-center"
            >
              <Icon size={24} className="text-gold-500 mx-auto mb-3" strokeWidth={1.5} />
              <div className="font-display text-3xl font-bold text-stone-900 mb-1">{s.num}</div>
              <div className="text-xs text-stone-400 uppercase tracking-widest">{s.label}</div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Divider */}
      <div className="w-full h-px bg-stone-200 mb-20" />

      {/* Founder section */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white rounded-2xl border border-stone-100 shadow-card overflow-hidden"
      >
        {/* Gold top accent */}
        <div className="h-[3px] w-full bg-gold-gradient" />

        <div className="p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center md:items-start">
          {/* Founder photo */}
          <div className="shrink-0">
            <div className="w-40 h-40 md:w-52 md:h-52 rounded-2xl overflow-hidden border-4 border-stone-100 shadow-card">
              <img
                src="/founder.png"
                alt="Chandra Kumar – Founder"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Founder content */}
          <div className="flex-1">
            <span className="section-label">Meet The Founder</span>
            <h3 className="font-display text-2xl md:text-3xl text-stone-900 mt-2 mb-1">Chandra Kumar</h3>
            <p className="text-gold-600 text-sm font-semibold tracking-wide uppercase mb-5">Sri Amman Group Of Companies</p>

            <div className="space-y-4 text-stone-600 font-serif text-base leading-relaxed">
              <p>
                Born in the village of Boothamangalam in Madurai District, Chandra Kumar completed his schooling
                at SVK Higher Secondary School, Thekkur, and his graduation in Melur. Coming from an agricultural
                family, he was instilled with the values of hard work and perseverance.
              </p>
              <p>
                Since 2015, he has been successfully running Sri Amman Tiles across two locations, leading a team
                of 20+ skilled staff members. With extensive experience in tiles and granites across South India,
                he has built a strong reputation for quality, trust, and customer satisfaction.
              </p>
              <p>
                Today, his mission is not only to grow a successful business, but to create lasting value for every
                customer — through durable, elegant, and modern building solutions.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
);

export default About;
