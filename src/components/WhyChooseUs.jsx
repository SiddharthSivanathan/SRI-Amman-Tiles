import React from 'react';
import { CheckCircle2, ShieldCheck, Gem, HeartHandshake, Zap, Trophy } from 'lucide-react';

const allReasons = [
  { text: 'Complete building solution under one roof', icon: <ShieldCheck size={20} /> },
  { text: 'Warm welcoming of every Customer', icon: <HeartHandshake size={20} /> },
  { text: 'Clean and clear showroom display', icon: <Gem size={20} /> },
  { text: 'Timely service', icon: <Zap size={20} /> },
  { text: 'Futuristic designs at best rates', icon: <Trophy size={20} /> },
  { text: 'Listening to the customers', icon: <CheckCircle2 size={20} /> },
  { text: 'Well experienced staffs', icon: <CheckCircle2 size={20} /> },
  { text: 'Pleasant Experience', icon: <HeartHandshake size={20} /> },
  { text: 'Excellent customer support', icon: <ShieldCheck size={20} /> },
  { text: 'Ready to give more than business', icon: <CheckCircle2 size={20} /> },
  { text: 'Direct factory billing for best prices', icon: <Gem size={20} /> },
  { text: 'Free consultation for designs', icon: <CheckCircle2 size={20} /> },
  { text: 'Value for the money', icon: <Trophy size={20} /> },
  { text: 'Labour arrangements available', icon: <ShieldCheck size={20} /> },
  { text: 'Free delivery service', icon: <Zap size={20} /> },
];
const WhyChooseUs = () => {
  return (
    <section className="py-24 lg:py-32 bg-transparent relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest text-white/50 uppercase mb-3">Our Commitment</p>
          <h2
            className="text-4xl md:text-5xl font-medium tracking-tight text-transparent bg-clip-text inline-block"
            style={{ backgroundImage: 'linear-gradient(144.5deg, #FFFFFF 28%, rgba(0, 0, 0, 0) 115%)' }}
          >
            Why Sri Amman Tiles?
          </h2>
          <div className="mt-6 w-24 h-1.5 bg-gradient-to-r from-white/20 to-white/60 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {allReasons.map((reason, i) => (
            <div
              key={i}
              className="group bg-white/5 p-6 rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 border border-white/10 flex items-start space-x-4 relative overflow-hidden backdrop-blur-sm"
            >
              {/* Subtle hover gradient on the left edge */}
              <div className="absolute top-0 left-0 w-1 h-full bg-white transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom"></div>

              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors duration-300 text-white">
                {reason.icon}
              </div>
              <div className="flex-1 mt-2">
                <h4 className="text-white/80 font-semibold text-sm md:text-base leading-snug group-hover:text-white transition-colors duration-300">
                  {reason.text}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
