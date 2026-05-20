import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const FbIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const IgIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;

const Footer = ({ setActivePage }) => {
  const go = (page, id) => {
    setActivePage(page);
    if (id) {
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-stone-950 text-white">
      {/* Gold top accent */}
      <div className="h-[2px] w-full bg-gold-gradient" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">

          {/* Brand */}
          <div>
            <button onClick={() => go('home', null)} className="flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/10 flex items-center justify-center border border-white/10">
                <img src="/logo.png" alt="Sri Amman Tiles" className="h-9 w-auto object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-semibold text-white tracking-wide">Sri Amman Tiles</span>
              </div>
            </button>
            <p className="text-stone-400 text-sm leading-relaxed mb-5 font-sans">
              Melur's most trusted showroom for premium tiles, granite, and complete building materials. 15+ years of quality service.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-gold-600/20 hover:border-gold-500/30 flex items-center justify-center text-stone-400 hover:text-gold-400 transition-all duration-200">
                <FbIcon />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-gold-600/20 hover:border-gold-500/30 flex items-center justify-center text-stone-400 hover:text-gold-400 transition-all duration-200">
                <IgIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Home',        page: 'home',         id: null },
                { name: 'About Us',    page: 'about',        id: null },
                { name: 'Products',    page: 'home',         id: 'products' },
                { name: 'Gallery',     page: 'gallery',      id: null },
                { name: 'Reviews',     page: 'testimonials', id: null },
                { name: 'Contact Us',  page: 'home',         id: 'contact' },
              ].map((l) => (
                <li key={l.name}>
                  <button
                    onClick={() => go(l.page, l.id)}
                    className="text-stone-400 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-1.5 font-sans group"
                  >
                    <span className="w-1 h-1 rounded-full bg-stone-600 group-hover:bg-gold-500 transition-colors" />
                    {l.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-5">Products</h4>
            <ul className="space-y-2.5">
              {['Premium Tiles', 'Granite & Kadappa', 'Sanitary Ware', 'Electrical', 'Plumbing', 'Paints & Hardware'].map((p) => (
                <li key={p}>
                  <button
                    onClick={() => go('home', 'products')}
                    className="text-stone-400 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-1.5 font-sans group"
                  >
                    <span className="w-1 h-1 rounded-full bg-stone-600 group-hover:bg-gold-500 transition-colors" />
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-5">Find Us</h4>
            <div className="space-y-4 font-sans">
              <div className="flex items-start gap-2.5 text-stone-400 text-sm">
                <MapPin size={14} className="text-gold-500 shrink-0 mt-0.5" />
                <span>Karungalakudi Rd, Melur,<br />Tamil Nadu 625101</span>
              </div>
              <a href="tel:+919942379987" className="flex items-center gap-2.5 text-stone-400 hover:text-gold-400 text-sm transition-colors">
                <Phone size={14} className="text-gold-500 shrink-0" />
                +91 99423 79987
              </a>
              <a href="mailto:sriammangranitesandtiles@gmail.com" className="flex items-start gap-2.5 text-stone-400 hover:text-gold-400 text-sm transition-colors break-all">
                <Mail size={14} className="text-gold-500 shrink-0 mt-0.5" />
                sriammangranitesandtiles@gmail.com
              </a>
              <div className="flex items-center gap-2.5 text-stone-400 text-sm">
                <Clock size={14} className="text-gold-500 shrink-0" />
                <span>Mon–Sat: 9 AM – 7 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-xs font-sans">
            &copy; {new Date().getFullYear()} Sri Amman Tiles. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-stone-500 hover:text-gold-400 text-xs transition-colors font-sans">Privacy Policy</a>
            <a href="#" className="text-stone-500 hover:text-gold-400 text-xs transition-colors font-sans">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
