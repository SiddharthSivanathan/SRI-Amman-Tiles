import React from 'react';
import { MapPin, Mail, Phone, Clock, Navigation } from 'lucide-react';

const ContactInfoItem = ({ icon: Icon, title, children }) => (
  <div className="flex items-start space-x-5 group cursor-default">
    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-1 group-hover:bg-white/10 transition-all duration-300 group-hover:scale-110 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
      <Icon size={24} className="text-white transition-colors duration-300" />
    </div>
    <div>
      <h4 className="text-sm font-bold tracking-wider text-white/50 uppercase mb-1">{title}</h4>
      <div className="text-white text-base leading-relaxed font-medium">{children}</div>
    </div>
  </div>
);

const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-transparent relative">
      <div className="container mx-auto px-4 md:px-6">

        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm font-bold tracking-widest text-white/50 uppercase mb-3">Get In Touch</p>
          <h2
            className="text-4xl md:text-5xl font-medium tracking-tight text-transparent bg-clip-text inline-block"
            style={{ backgroundImage: 'linear-gradient(144.5deg, #FFFFFF 28%, rgba(0, 0, 0, 0) 115%)' }}
          >
            Visit Our Showroom
          </h2>
          <div className="mt-6 w-24 h-1.5 bg-gradient-to-r from-white/20 to-white/60 mx-auto rounded-full"></div>
        </div>

        {/* Premium Overlapping Layout */}
        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center">

          {/* Dark Floating Contact Card */}
          <div className="w-full lg:w-5/12 z-20 relative lg:-mr-12 mb-10 lg:mb-0">
            <div className="bg-white/5 rounded-[2rem] shadow-[0_0_20px_rgba(255,255,255,0.05)] p-10 lg:p-14 border border-white/10 relative overflow-hidden backdrop-blur-md">
              {/* Decorative glows */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

              <h3 className="text-3xl font-medium text-white mb-10 relative z-10">Contact Details</h3>

              <div className="space-y-10 relative z-10">
                <ContactInfoItem icon={MapPin} title="Our Location">
                  <p>Sri Amman Tiles</p>
                  <p className="text-white/70 text-sm mt-1">Karungalakudi Rd, Melur, <br />Tamil Nadu 625101</p>
                </ContactInfoItem>

                <ContactInfoItem icon={Mail} title="Email Address">
                  <a href="mailto:sriammangranitesandtiles@gmail.com" className="hover:text-white/80 transition-colors block">
                    sriammangranitesandtiles@gmail.com
                  </a>
                </ContactInfoItem>

                <ContactInfoItem icon={Phone} title="Phone Numbers">
                  <p className="hover:text-white/80 transition-colors cursor-pointer">
                    <span className="text-white/50 text-sm mr-2">Tiles:</span> +91 99423 79987
                  </p>
                  <p className="hover:text-white/80 transition-colors cursor-pointer mt-2">
                    <span className="text-white/50 text-sm mr-2">Sanitary:</span> +91 63835 01937
                  </p>
                </ContactInfoItem>

                <ContactInfoItem icon={Clock} title="Working Hours">
                  <p>Monday - Sunday</p>
                  <p className="text-white/70 mt-1">9:00 AM - 7:00 PM</p>
                  <span className="inline-block px-3 py-1 bg-white/10 text-white/80 border border-white/20 rounded-full text-xs font-bold mt-3 uppercase tracking-wider">
                    Sunday Holiday
                  </span>
                </ContactInfoItem>
              </div>
            </div>
          </div>

          {/* Large Map Container */}
          <div className="w-full lg:w-7/12 h-[400px] lg:h-[550px] rounded-[2rem] overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.05)] relative z-10 border border-white/10">
            <div className="absolute top-6 right-6 z-30">
              <a href="https://maps.google.com/maps?q=Melur,%20Tamil%20Nadu%20625101" target="_blank" rel="noopener noreferrer" className="bg-black/60 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-full shadow-lg font-bold text-sm flex items-center hover:bg-white/10 transition-colors duration-300 group">
                <Navigation className="w-4 h-4 mr-2 group-hover:rotate-45 transition-transform" />
                Open in Maps
              </a>
            </div>
            {/* Real embedded Google Map using iframe with dark mode filter */}
            <iframe
              src="https://maps.google.com/maps?q=Melur,%20Tamil%20Nadu%20625101&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full filter invert hue-rotate-180 contrast-125 opacity-80"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
