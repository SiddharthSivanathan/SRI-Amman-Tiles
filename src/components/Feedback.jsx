import React, { useState } from 'react';
import { Star, Send, CheckCircle } from 'lucide-react';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      // Reset form after 5 seconds
      setIsSubmitted(false);
      setRating(0);
    }, 5000);
  };

  return (
    <section className="py-20 bg-transparent border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.05)] overflow-hidden backdrop-blur-sm">
          <div className="grid md:grid-cols-5">
            {/* Left side info */}
            <div className="bg-white/5 border-r border-white/10 p-8 md:p-10 text-white md:col-span-2 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl opacity-50 transform translate-x-10 -translate-y-10"></div>
              <div className="relative z-10">
                <h3 
                  className="text-2xl font-medium tracking-tight text-transparent bg-clip-text mb-4 inline-block"
                  style={{ backgroundImage: 'linear-gradient(144.5deg, #FFFFFF 28%, rgba(0, 0, 0, 0) 115%)' }}
                >
                  We Value Your Feedback
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Your opinion helps us improve our services and product collection. Let us know how your experience was at Sri Amman Tiles!
                </p>
                <div className="mt-auto">
                  <p className="text-white/50 font-bold text-sm">Thank you for helping us grow.</p>
                </div>
              </div>
            </div>

            {/* Right side form */}
            <div className="p-8 md:p-10 md:col-span-3">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Feedback Received!</h4>
                  <p className="text-white/70 text-sm">
                    Thank you for taking the time to share your thoughts. We greatly appreciate it!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-1">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-colors text-white placeholder-white/50 text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-1">Phone Number</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-colors text-white placeholder-white/50 text-sm"
                        placeholder="+91 99423 79987"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white/80 mb-2">How would you rate us? *</label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="focus:outline-none transition-transform hover:scale-110"
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(0)}
                          onClick={() => setRating(star)}
                        >
                          <Star 
                            className={`w-8 h-8 ${
                              star <= (hoveredRating || rating) 
                                ? 'text-white fill-white' 
                                : 'text-white/20 fill-white/20'
                            } transition-colors duration-200`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white/80 mb-1">Your Feedback *</label>
                    <textarea 
                      required
                      rows="4"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/30 transition-colors text-white placeholder-white/50 text-sm resize-none"
                      placeholder="Tell us what you loved, or what we can do better..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="relative group rounded-full w-full p-[0.6px] bg-white/30 overflow-hidden mt-4"
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[10px] bg-white/80 blur-md rounded-full"></div>
                    <div className="relative bg-white rounded-full py-[11px] shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center">
                      <span className="text-black text-[14px] font-medium flex items-center">
                        Submit Feedback
                        <Send className="w-4 h-4 ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </span>
                    </div>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feedback;
