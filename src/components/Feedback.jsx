import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Send, CheckCircle } from 'lucide-react';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setRating(0); }, 5000);
  };

  return (
    <section className="section-spacing bg-cream bg-marble border-t border-stone-100">
      <div className="max-w-4xl mx-auto px-5 md:px-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-2xl shadow-card-lg border border-stone-100 overflow-hidden"
        >
          {/* Gold top accent */}
          <div className="h-[3px] w-full bg-gold-gradient" />

          <div className="grid md:grid-cols-5">
            {/* Left info panel */}
            <div className="md:col-span-2 bg-stone-900 p-8 md:p-10 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <h3 className="font-display text-2xl text-white mb-4">We Value Your Feedback</h3>
                <p className="text-stone-400 text-sm leading-relaxed mb-6 font-sans">
                  Your opinion helps us improve our services and product collection. Let us know how your experience was at Sri Amman Tiles!
                </p>
                <p className="text-gold-400 text-xs font-semibold tracking-wide uppercase">Thank you for helping us grow.</p>
              </div>
            </div>

            {/* Right form */}
            <div className="md:col-span-3 p-8 md:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 bg-gold-50 border border-gold-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-gold-600" />
                  </div>
                  <h4 className="text-xl font-display text-stone-900 mb-2">Feedback Received!</h4>
                  <p className="text-stone-500 text-sm font-sans">Thank you for taking the time to share your thoughts. We greatly appreciate it!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold tracking-wide text-stone-600 uppercase mb-1.5">Full Name *</label>
                      <input
                        type="text" required
                        className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 text-stone-900 text-sm placeholder-stone-300 transition-all font-sans"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold tracking-wide text-stone-600 uppercase mb-1.5">Phone</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 text-stone-900 text-sm placeholder-stone-300 transition-all font-sans"
                        placeholder="+91 99423 79987"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wide text-stone-600 uppercase mb-2">Your Rating *</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s} type="button"
                          onMouseEnter={() => setHovered(s)}
                          onMouseLeave={() => setHovered(0)}
                          onClick={() => setRating(s)}
                          className="focus:outline-none hover:scale-110 transition-transform"
                        >
                          <Star
                            size={28}
                            className={`transition-colors duration-150 ${
                              s <= (hovered || rating) ? 'text-gold-500 fill-gold-500' : 'text-stone-200 fill-stone-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wide text-stone-600 uppercase mb-1.5">Feedback *</label>
                    <textarea
                      required rows="4"
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 text-stone-900 text-sm placeholder-stone-300 transition-all resize-none font-sans"
                      placeholder="Tell us what you loved, or what we can do better..."
                    />
                  </div>

                  <button type="submit" className="btn-gold w-full justify-center mt-2">
                    Submit Feedback
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Feedback;
