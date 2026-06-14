"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Thusitha Ranasinghe",
    role: "Home Owner, Colombo",
    review: "Installed a 4-camera system at my house. The wiring is incredibly neat, and the mobile application works flawlessly. High-quality cameras and outstanding customer support!",
    rating: 5,
  },
  {
    id: 2,
    name: "Dilini Senanayake",
    role: "Retail Store Owner, Kandy",
    review: "TrustView Security set up outdoor bullet cameras for our shop. Their pricing was very fair, and the installation team was highly professional. Definitely recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Pradeep Perera",
    role: "Office Manager, Gampaha",
    review: "Excellent response time! We needed urgent office security camera configuration, and they sorted it out on the same day. Great remote monitoring support.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden" id="testimonials">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-1/10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-primary font-bold text-xs uppercase tracking-widest mb-3"
          >
            Client Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Trusted by Hundreds
          </motion.h2>
        </div>

        {/* Testimonial Slider Frame */}
        <div className="relative bg-card border border-border/80 rounded-3xl p-8 sm:p-12 shadow-xl glow-card min-h-[320px] sm:min-h-[280px] flex flex-col justify-between overflow-hidden">
          {/* Decorative quote icon */}
          <Quote className="absolute right-8 top-8 w-24 h-24 text-white/5 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6"
            >
              {/* Stars */}
              <div className="flex items-center gap-1">
                {[...Array(reviews[current].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base sm:text-lg text-white/95 italic leading-relaxed">
                &ldquo;{reviews[current].review}&rdquo;
              </p>

              {/* Reviewer Details */}
              <div className="flex flex-col">
                <span className="font-bold text-white tracking-wide text-sm sm:text-base">
                  {reviews[current].name}
                </span>
                <span className="text-xs text-primary font-medium mt-0.5">
                  {reviews[current].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-end gap-3 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-xl bg-secondary hover:bg-secondary-hover border border-border text-white flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-xl bg-secondary hover:bg-secondary-hover border border-border text-white flex items-center justify-center transition-all duration-300 active:scale-95"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
