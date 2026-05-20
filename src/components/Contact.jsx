import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Navigation, ArrowRight } from 'lucide-react';
import ScrollReveal3D from './ScrollReveal3D';

const InfoItem = ({ icon: Icon, title, children }) => (
  <div className="flex items-start gap-4 group">
    <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-gold-500/20 group-hover:border-gold-400/30 transition-all duration-300">
      <Icon size={20} className="text-gold-300 group-hover:text-gold-200 transition-colors" />
    </div>
    <div>
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-stone-500 mb-1">{title}</p>
      <div className="text-white text-sm leading-relaxed font-sans">{children}</div>
    </div>
  </div>
);

const Contact = () => (
  <section id="contact" className="section-spacing bg-stone-50 relative overflow-hidden section-depth">
    {/* Background floating tile shapes */}
    <div className="absolute top-14 left-8 w-12 h-12 border border-gold-200/30 rounded-md animate-float-tile opacity-40 pointer-events-none" />
    <div className="absolute bottom-12 right-8 w-10 h-10 border border-gold-300/25 rounded-sm animate-float-tile-alt opacity-35 pointer-events-none" style={{ animationDelay: '1.3s' }} />

    <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">

      {/* Header */}
      <ScrollReveal3D direction="up">
        <div className="text-center mb-16">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title mt-3 mb-4">Visit Our Showroom</h2>
          <div className="gold-line mx-auto mb-5" />
          <p className="section-subtitle max-w-lg mx-auto">
            Come experience our collection in person. Our experts are ready to help you find the perfect tiles for your dream space.
          </p>
        </div>
      </ScrollReveal3D>

      {/* Split layout */}
      <div className="grid lg:grid-cols-5 gap-6 lg:gap-0 items-stretch rounded-2xl overflow-hidden shadow-float" style={{ boxShadow: '0 4px 12px rgba(28,25,23,0.04), 0 12px 32px rgba(28,25,23,0.08), 0 32px 72px rgba(28,25,23,0.10), 0 64px 120px rgba(28,25,23,0.06)' }}>

        {/* Dark panel */}
        <ScrollReveal3D direction="left" delay={0} className="lg:col-span-2">
          <div className="bg-stone-900 p-8 md:p-10 relative overflow-hidden h-full">
            {/* Gold glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/8 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold-500/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />
            {/* Floating tile shapes inside dark panel */}
            <div className="absolute top-8 left-6 w-8 h-8 border border-gold-500/20 rotate-45 rounded-sm pointer-events-none animate-float-tile opacity-50" />
            <div className="absolute bottom-24 right-6 w-6 h-6 border border-gold-400/15 rotate-45 rounded-sm pointer-events-none animate-float-tile-alt opacity-40" style={{ animationDelay: '2s' }} />

            {/* Gold top accent */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gold-gradient" />

            <div className="relative z-10">
              <h3 className="font-display text-2xl text-white mb-2">Contact Details</h3>
              <p className="text-stone-400 text-sm mb-8 font-sans">Reach us anytime during working hours.</p>

              <div className="space-y-7">
                <InfoItem icon={MapPin} title="Location">
                  <p className="text-white">Sri Amman Tiles</p>
                  <p className="text-stone-400 mt-0.5">Karungalakudi Rd, Melur,<br />Tamil Nadu 625101</p>
                </InfoItem>

                <InfoItem icon={Mail} title="Email">
                  <a href="mailto:sriammangranitesandtiles@gmail.com" className="text-gold-300 hover:text-gold-200 transition-colors break-all">
                    sriammangranitesandtiles@gmail.com
                  </a>
                </InfoItem>

                <InfoItem icon={Phone} title="Phone">
                  <p>
                    <span className="text-stone-500 text-xs mr-1">Tiles:</span>
                    <a href="tel:+919942379987" className="hover:text-gold-300 transition-colors">+91 99423 79987</a>
                  </p>
                  <p className="mt-1">
                    <span className="text-stone-500 text-xs mr-1">Sanitary:</span>
                    <a href="tel:+916383501937" className="hover:text-gold-300 transition-colors">+91 63835 01937</a>
                  </p>
                </InfoItem>

                <InfoItem icon={Clock} title="Working Hours">
                  <p>Monday – Saturday</p>
                  <p className="text-stone-400 mt-0.5">9:00 AM – 7:00 PM</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-stone-800 border border-stone-700 text-stone-400 rounded-full text-xs font-medium">
                    Closed on Sundays
                  </span>
                </InfoItem>
              </div>

              <motion.a
                href="https://maps.google.com/maps?q=Melur,+Tamil+Nadu+625101"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="mt-10 flex items-center gap-2 w-full justify-center py-3.5 rounded-xl bg-gold-600 hover:bg-gold-500 text-white font-semibold text-sm transition-all duration-300 shadow-gold group"
              >
                <Navigation size={16} />
                Open in Google Maps
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </motion.a>
            </div>
          </div>
        </ScrollReveal3D>

        {/* Map */}
        <ScrollReveal3D direction="right" delay={0.15} className="lg:col-span-3">
          <div className="h-[350px] lg:h-full relative overflow-hidden min-h-[350px]">
            <iframe
              src="https://maps.google.com/maps?q=Melur,%20Tamil%20Nadu%20625101&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Sri Amman Tiles Location"
            />
          </div>
        </ScrollReveal3D>
      </div>
    </div>
  </section>
);

export default Contact;
