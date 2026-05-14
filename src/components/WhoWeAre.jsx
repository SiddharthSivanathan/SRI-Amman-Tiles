import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhoWeAre = () => {
  return (
    <section id="about" className="py-[120px] bg-transparent text-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Image */}
          <div className="relative group overflow-hidden rounded-2xl shadow-xl w-full h-[400px] md:h-[500px]">
            <div className="absolute inset-0 bg-white/5 rounded-2xl transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6 -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
              alt="Sri Amman Tiles Showroom Exterior"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Glowing Sign Overlay */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90%] text-center bg-black/40 backdrop-blur-sm py-3 px-6 rounded-xl border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wider" style={{ textShadow: '0 0 10px rgba(255,255,255,0.5), 0 0 20px rgba(255,255,255,0.3)' }}>
                SRI AMMAN TILES
              </h2>
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-2 -left-2 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 z-10">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center">
                <span className="font-bold text-2xl text-white">15+</span>
              </div>
              <p className="text-xs font-semibold text-center mt-2 text-white/80">Years of Trust</p>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-xl">
            <h2
              className="text-3xl md:text-4xl font-medium mb-6 uppercase tracking-tight text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(144.5deg, #FFFFFF 28%, rgba(0, 0, 0, 0) 115%)' }}
            >
              OUR BRIEF DESCRIPTION
            </h2>

            <p className="text-white/70 mb-6 leading-relaxed">
              Sri Amman Tiles is a trusted tiles and building materials store in Melur, serving customers across the region with premium tiles, granite, sanitary ware, and construction essentials. We bring futuristic designs at the best rates, with experienced staff and outstanding customer support. Well-experienced staffs, excellent customer service.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="text-white shrink-0 mt-1" size={20} />
                <span className="text-white/80">Started with a vision to eliminate long-distance travel for quality materials.</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="text-white shrink-0 mt-1" size={20} />
                <span className="text-white/80">Direct billing from factories ensuring the best pricing for our customers.</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="text-white shrink-0 mt-1" size={20} />
                <span className="text-white/80">A complete building solution under one roof.</span>
              </li>
            </ul>

            <a href="#contact" className="inline-block relative group rounded-full p-[0.6px] bg-white/30 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[10px] bg-white/80 blur-md rounded-full"></div>
              <div className="relative bg-white rounded-full px-[29px] py-[11px] shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                <span className="text-black text-[14px] font-medium">Visit Our Showroom</span>
              </div>
            </a>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { number: "15+", label: "Years of Service" },
            { number: "100+", label: "Designs" },
            { number: "1000+", label: "Successful Orders" },
            { number: "5000+", label: "Trusted Clients" }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-md shadow-lg hover:bg-white/10 transition-colors duration-300">
              <div className="text-3xl md:text-4xl font-bold font-['Cinzel',serif] text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 mb-2">
                {stat.number}
              </div>
              <div className="text-xs md:text-sm text-white/70 uppercase tracking-[2px] font-medium font-sans">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
