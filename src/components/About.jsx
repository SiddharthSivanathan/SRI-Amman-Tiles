import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="min-h-screen pt-10 pb-20 px-6 relative overflow-hidden font-['General_Sans',sans-serif] bg-transparent">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* Company Description Section */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6"
          >
            <span className="text-xs font-semibold tracking-[3px] text-yellow-500 uppercase">Our Story</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold font-['Cinzel',serif] text-white tracking-wide mb-8 leading-tight"
          >
            Redefining Spaces With <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">Uncompromising Quality</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto space-y-6 text-white/70 leading-[1.8] text-lg font-light"
          >
            <p>
              Founded with a vision to redefine architectural beauty, <span className="text-white font-medium">Sri Amman Tiles</span> has grown into one of the most trusted destinations for premium tiles, granites, sanitary wares, and building materials in Melur and the surrounding regions.
            </p>
            <p>
              With two well-established showrooms in different locations, we proudly serve a wide range of residential and commercial customers with excellence, reliability, and unmatched product quality. Over the years, we have built a strong reputation through our commitment to customer satisfaction, transparent business practices, and premium collections sourced from leading manufacturers across India.
            </p>
            <p>
              We believe every space deserves a perfect balance of luxury, durability, and timeless elegance. Our carefully curated collections feature modern, classic, and contemporary designs that suit every style and budget. From stylish interiors to durable exterior solutions, we help customers transform their dream spaces into reality.
            </p>
            <p>
              At Sri Amman Tiles, we are not just selling products — we are delivering trust, quality, innovation, and lasting value for every project we serve.
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-24"></div>

        {/* Founder Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative rounded-[32px] overflow-hidden bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 p-[1px] shadow-[0_0_50px_rgba(0,0,0,0.3)]"
        >
          <div className="bg-[#04060b]/90 backdrop-blur-xl rounded-[31px] p-8 md:p-14 relative overflow-hidden flex flex-col md:flex-row gap-12 items-center">
            
            {/* Subtle inner glow */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 blur-[80px] rounded-full pointer-events-none"></div>

            {/* Founder Image */}
            <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-full overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(234,179,8,0.15)] relative z-10 p-2 bg-white/5 backdrop-blur-md">
              <img 
                src="/founder.png" 
                alt="Chandra Kumar - Founder" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            
            {/* Founder Content */}
            <div className="space-y-6 relative z-10 text-center md:text-left flex-1">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 font-['Cinzel',serif]">Chandra Kumar</h3>
                <p className="text-yellow-500 text-sm font-semibold tracking-[2px] uppercase">Sri Amman Group Of Companies</p>
              </div>
              
              <div className="space-y-4 text-white/70 leading-[1.8] font-light">
                <p>
                  I am Chandr Kumar, born in the small village of Boothamangalam in Madurai District, Tamil Nadu. I completed my schooling at SVK Higher Secondary School, Thekkur, in Sivagangai District, and pursued my graduation in Melur, Madurai District.
                </p>
                <p>
                  I am proud to come from an agricultural family, which instilled in me the values of hard work, dedication, and perseverance from an early age.
                </p>
                <p>
                  Since 2015, I have been successfully running my company across two different locations, leading and managing a team of more than 20 skilled staff members. With extensive experience in tiles and granites across the South Zone, I have built a strong reputation for quality, trust, and customer satisfaction in the industry.
                </p>
                <p>
                  Today, our mission is not only to grow as a successful business but also to create value for customers by offering durable, elegant, and modern solutions for homes and commercial spaces. With passion, experience, and a customer-first approach, we continue to move forward towards greater excellence and innovation in the industry.
                </p>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
