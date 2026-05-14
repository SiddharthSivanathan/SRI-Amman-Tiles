import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TopNav = ({ activePage, setActivePage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (page, sectionId) => {
    setActivePage(page);
    setIsMobileMenuOpen(false); // Close mobile menu if open
    
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'HOME', page: 'home', sectionId: null },
    { name: 'ABOUT US', page: 'about', sectionId: null },
    { name: 'PRODUCTS', page: 'home', sectionId: 'products' },
    { name: 'GALLERY', page: 'gallery', sectionId: null },
    { name: 'REVIEWS', page: 'testimonials', sectionId: null },
    { name: 'CONTACT US', page: 'home', sectionId: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-[#04060b]/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="flex items-center justify-between px-6 md:px-[120px] py-[15px]">
        {/* Logo */}
        <div 
          className="flex items-center gap-4 cursor-pointer group z-50"
          onClick={() => handleNavClick('home', null)}
        >
          <div className="bg-white rounded-t-full rounded-b-sm overflow-hidden flex items-end justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            <img 
              src="/logo.png" 
              alt="Sri Amman Tiles Logo" 
              className="h-10 md:h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300 transform origin-bottom"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          <div className="flex flex-col text-white">
            <span className="text-xl md:text-2xl font-bold font-serif leading-tight">Sri Amman Tiles</span>
            <span className="text-xs md:text-sm font-tamil text-white/70 font-medium">ஸ்ரீ அம்மன் டைல்ஸ்</span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-[30px]">
          {navLinks.map((item) => (
            <button 
              key={item.name} 
              onClick={() => handleNavClick(item.page, item.sectionId)}
              className={`text-[14px] font-medium transition-colors ${
                activePage === item.page && (item.name === 'GALLERY' || item.name === 'REVIEWS' || item.name === 'ABOUT US') 
                  ? 'text-yellow-400' 
                  : 'text-white hover:text-white/80'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Desktop Right Side (CTA) */}
        <div className="hidden lg:flex items-center gap-6">
          <button 
            onClick={() => handleNavClick('home', 'contact')}
            className="relative group rounded-full p-[0.6px] bg-white/30 overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[10px] bg-white/50 blur-md rounded-full"></div>
            <div className="relative bg-black rounded-full px-[29px] py-[11px]">
              <span className="text-white text-[14px] font-medium">Contact Us</span>
            </div>
          </button>
        </div>

        {/* Mobile Hamburger Menu Icon */}
        <button 
          className="lg:hidden text-white z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[75px] bg-[#04060b] z-40 flex flex-col px-6 py-8 h-[calc(100vh-75px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-6 items-center w-full mt-4">
              {navLinks.map((item) => (
                <button 
                  key={item.name} 
                  onClick={() => handleNavClick(item.page, item.sectionId)}
                  className={`text-xl font-medium tracking-wide transition-colors ${
                    activePage === item.page && (item.name === 'GALLERY' || item.name === 'REVIEWS' || item.name === 'ABOUT US') 
                      ? 'text-yellow-400' 
                      : 'text-white hover:text-white/80'
                  }`}
                >
                  {item.name}
                </button>
              ))}

              <div className="w-16 h-[1px] bg-white/20 my-4"></div>

              {/* Mobile Socials */}
              <div className="flex items-center gap-8 mb-6">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
              </div>

              <button 
                onClick={() => handleNavClick('home', 'contact')}
                className="w-full max-w-[250px] py-4 bg-white text-black font-semibold rounded-full mt-4"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default TopNav;
