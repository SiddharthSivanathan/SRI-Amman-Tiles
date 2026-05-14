import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Col 1: Logo & Info */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white rounded-t-full rounded-b-sm overflow-hidden flex items-end justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                <img 
                  src="/logo.png" 
                  alt="Sri Amman Tiles Logo" 
                  className="h-10 w-auto object-contain transform origin-bottom"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-serif leading-tight text-white">Sri Amman Tiles</span>
                <span className="text-xs font-tamil text-white/70 font-medium">ஸ்ரீ அம்மன் டைல்ஸ்</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Futuristic designs for every dream home. Melur's most trusted building materials showroom.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-lg font-medium mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> Home</a></li>
              <li><a href="#about" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> About Us</a></li>
              <li><a href="#products" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> Products</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> Contact Us</a></li>
            </ul>
          </div>

          {/* Col 3: Products */}
          <div>
            <h4 className="text-lg font-medium mb-6 text-white">Products</h4>
            <ul className="space-y-3">
              <li><a href="#products" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> Premium Tiles</a></li>
              <li><a href="#products" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> Granite & Kadappa</a></li>
              <li><a href="#products" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> Sanitary Ware</a></li>
              <li><a href="#products" className="text-white/60 hover:text-white transition-colors text-sm flex items-center"><span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span> Electrical & Plumbing</a></li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="text-lg font-medium mb-6 text-white">Find Us</h4>
            <div className="text-white/60 text-sm space-y-2">
              <p className="font-semibold text-white mb-1">Sri Amman Tiles</p>
              <p>49X4+WWQ</p>
              <p>Melur, Tamil Nadu 625101</p>
              <p className="pt-2 text-white/80">info@sriammantiles.com</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/50 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Sri Amman Tiles. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-white/50 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-white/50 hover:text-white transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
