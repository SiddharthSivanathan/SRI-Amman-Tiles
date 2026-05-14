import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Thavasimuthu',
    initials: 'T',
    rating: 5,
    text: 'Futuristic designs 💥 Amazing collection of tiles! Absolutely loved the showroom experience.',
    color: 'bg-blue-500',
  },
  {
    name: 'K. Subreem Khan',
    initials: 'KS',
    rating: 5,
    text: 'Customer support and staff performance super. Very helpful and knowledgeable team!',
    color: 'bg-green-500',
  },
  {
    name: 'Sri Amman Granites',
    initials: 'SG',
    rating: 5,
    text: 'Well Experienced Staffs. They guided me to pick the perfect granite for my home. Highly recommended!',
    color: 'bg-purple-500',
  },
  {
    name: 'Ramesh Kumar',
    initials: 'RK',
    rating: 5,
    text: 'Best tiles collection in Melur. Great prices and excellent quality. Will definitely visit again!',
    color: 'bg-orange-500',
  },
];

const StarRating = ({ count }) => (
  <div className="flex space-x-1 mb-1">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={14} className="text-yellow-500 fill-yellow-500" />
    ))}
  </div>
);

const Reviews = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="py-20 lg:py-28 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <p className="text-white/50 font-bold tracking-widest text-sm uppercase mb-2">Reviews</p>
          <h2
            className="text-3xl md:text-4xl font-bold tracking-[2px] uppercase text-white inline-block font-['Cinzel',serif] leading-tight"
          >
            Customer Reviews
          </h2>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-white/20 to-white/60 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">

          {/* Carousel Container */}
          <div className="relative min-h-[450px] md:min-h-[250px] flex items-start md:items-center justify-center">
            {reviews.map((r, index) => {
              const isActive = index === currentSlide;
              return (
                <div
                  key={index}
                  className={`absolute top-0 md:top-auto w-full transition-all duration-500 ease-in-out ${isActive ? 'opacity-100 translate-x-0 scale-100 z-20' :
                      'opacity-0 translate-x-8 scale-95 z-0 pointer-events-none'
                    }`}
                >
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-12 shadow-[0_0_15px_rgba(255,255,255,0.05)] flex flex-col md:flex-row gap-6 md:gap-10 items-center md:items-start relative mx-2 backdrop-blur-sm font-['Inter',sans-serif]">

                    {/* Reviewer Info */}
                    <div className="flex flex-col items-center text-center md:w-1/4 shrink-0">
                      <div className={`${r.color} w-14 h-14 rounded-full flex items-center justify-center text-white font-medium text-lg mb-4`}>
                        {r.initials}
                      </div>
                      <h4 className="font-medium text-white text-[15px] mb-2">{r.name}</h4>
                      <StarRating count={r.rating} />
                    </div>

                    {/* Review Text */}
                    <div className="md:w-3/4 flex flex-col justify-center text-center md:text-left">
                      <Quote className="text-white/10 w-6 h-6 mb-4 mx-auto md:mx-0" />
                      <p className="text-[16px] md:text-[17px] text-[#d1d1d1] leading-[1.8] font-normal">
                        "{r.text}"
                      </p>

                      <div className="mt-4 flex justify-center md:justify-end">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#4285F4">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center mt-10 space-x-6">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex space-x-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (!isAnimating && currentSlide !== idx) {
                      setIsAnimating(true);
                      setCurrentSlide(idx);
                      setTimeout(() => setIsAnimating(false), 500);
                    }
                  }}
                  className={`transition-all duration-300 rounded-full ${currentSlide === idx ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
