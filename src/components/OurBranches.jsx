import React from 'react';
import { MapPin, Navigation, Store } from 'lucide-react';

const OurBranches = () => {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest text-white/50 uppercase mb-3">Our Locations</p>
          <h2
            className="text-4xl md:text-5xl font-medium tracking-tight text-transparent bg-clip-text inline-block"
            style={{ backgroundImage: 'linear-gradient(144.5deg, #FFFFFF 28%, rgba(0, 0, 0, 0) 115%)' }}
          >
            Explore Our Showrooms
          </h2>
          <div className="mt-6 w-24 h-1.5 bg-gradient-to-r from-white/20 to-white/60 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Branch Card 1 - Main Branch */}
          <div className="group bg-white/5 rounded-3xl p-8 md:p-10 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:border-white/30 transition-all duration-500 border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[280px] backdrop-blur-sm">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>

            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-colors duration-300">
                  <Store className="text-white w-7 h-7" />
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 relative">
                  <span className="absolute -left-1 -top-1 w-2.5 h-2.5 bg-white rounded-full animate-ping opacity-75"></span>
                  <span className="absolute -left-1 -top-1 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)]"></span>
                  <span className="ml-2">Now Open</span>
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">Melur Branch</h3>
              <p className="text-white/70 leading-relaxed mb-8 flex items-start">
                <MapPin className="w-5 h-5 mr-2 shrink-0 text-white/50 mt-0.5" />
                Melur, Karungalakudi, Madurai District, Tamil Nadu
              </p>
            </div>

            <a href="#" className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 hover:border-white/30 font-semibold transition-all duration-300 group/btn">
              Get Directions
              <Navigation className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Branch Card 2 - New Branch */}
          <div className="group bg-white/5 rounded-3xl p-8 md:p-10 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:border-white/30 transition-all duration-500 border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[280px] backdrop-blur-sm">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>

            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-colors duration-300">
                  <Store className="text-white w-7 h-7" />
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 text-white/60 text-xs font-semibold border border-white/10">
                  Established
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">Singamunari Branch</h3>
              <p className="text-white/70 leading-relaxed mb-8 flex items-start">
                <MapPin className="w-5 h-5 mr-2 shrink-0 text-white/50 mt-0.5" />
                Singamunari, Sivagangai District, Tamil Nadu
              </p>
            </div>

            <a href="#" className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 hover:border-white/30 font-semibold transition-all duration-300 group/btn">
              Get Directions
              <Navigation className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>

        <div className="text-center mt-16 max-w-2xl mx-auto">
          <p className="text-white/60 font-medium leading-relaxed">
            Serving customers across Melur and Sivagangai with premium tiles, granite, and complete building solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurBranches;
