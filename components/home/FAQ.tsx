"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Which CCTV camera is best for home?",
    answer: "For indoor spaces, Dome cameras are best as they are compact and look neat. For outdoor areas, Bullet cameras are preferred due to their high weatherproofing and deterrence effect. Wireless smart cameras are also excellent if you prefer a quick setup without cabling.",
  },
  {
    question: "How many cameras do I need for my house?",
    answer: "Usually, a standard 2-story home requires 4 cameras: covering the front gate/yard, back entrance, garage/driveway, and main side passageway. We can evaluate your property layout to suggest the exact count.",
  },
  {
    question: "Do you provide installation services in Sri Lanka?",
    answer: "Yes! We provide professional CCTV installation services across Sri Lanka. Our expert technicians will lay cabling, mount the cameras, configure the recorders (DVR/NVR), and sync them with your smartphones.",
  },
  {
    question: "Do cameras work at night or in complete darkness?",
    answer: "Absolutely. All our cameras are equipped with Infrared (IR) night vision or full-color night vision sensors, allowing them to capture crisp images up to 20-30 meters even in absolute darkness.",
  },
  {
    question: "Can I monitor my CCTV feed from my smartphone?",
    answer: "Yes, we connect your security recording system to your local internet router. Once configured, you can watch live video feeds, play back recorded footage, and receive instant alert notifications from anywhere in the world using your iOS or Android phone.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 bg-[#0a0a0a]" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-primary font-bold text-xs uppercase tracking-widest mb-3"
          >
            Questions
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        {/* FAQ List */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-card border border-border/80 rounded-2xl overflow-hidden hover:border-primary/20 transition-colors duration-300"
              >
                {/* FAQ Header/Trigger */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 font-bold text-white hover:text-primary transition-colors focus:outline-none"
                >
                  <span className="text-sm sm:text-base tracking-wide">{faq.question}</span>
                  <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="w-4 h-4 text-primary" /> : <Plus className="w-4 h-4 text-white" />}
                  </div>
                </button>

                {/* FAQ Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-muted leading-relaxed border-t border-border/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
