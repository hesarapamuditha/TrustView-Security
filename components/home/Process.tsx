"use client";

import { motion } from "framer-motion";
import { MessageSquareCode, Users, Layers, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquareCode,
    title: "Contact Us",
    desc: "Reach out via WhatsApp or call us to share your security requirements.",
  },
  {
    number: "02",
    icon: Users,
    title: "Get Consultation",
    desc: "Our experts evaluate your site layout and suggest the ideal camera angles.",
  },
  {
    number: "03",
    icon: Layers,
    title: "Choose Products",
    desc: "Pick from our premium dome, bullet, or smart wireless security equipment.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Professional Setup",
    desc: "Our technicians run neat cabling and mount and configure the full system.",
  },
];

export default function Process() {
  return (
    <section className="relative py-24 bg-[#0a0a0a]" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-primary font-bold text-xs uppercase tracking-widest mb-3"
          >
            Workflow
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            How We Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-muted text-base"
          >
            Our simple, step-by-step setup workflow designed to secure your premises quickly and neatly.
          </motion.p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative">
          
          {/* Connecting line (Desktop only) */}
          <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 z-0" />
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center relative z-10 group"
              >
                {/* Step Circle */}
                <div className="w-20 h-20 rounded-full bg-secondary border-2 border-border/80 text-primary flex items-center justify-center mb-6 relative group-hover:border-primary/50 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300">
                  <Icon className="w-8 h-8 relative z-10" />
                  
                  {/* Step Number Badge */}
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary text-black font-extrabold text-[10px] flex items-center justify-center border-2 border-secondary shadow-md">
                    {step.number}
                  </span>
                </div>

                {/* Step Text */}
                <h3 className="text-lg font-bold text-white mb-2 tracking-wide group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed px-4">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
