"use client";

import { motion } from "framer-motion";
import { Award, Wrench, BadgePercent, Headphones, Truck, Lock } from "lucide-react";

const advantages = [
  {
    icon: Award,
    title: "High Quality CCTV Products",
    desc: "We supply only genuine, high-durability cameras and accessories from trusted global manufacturers.",
  },
  {
    icon: Wrench,
    title: "Professional Setup",
    desc: "Our installation technicians are certified, neat, and configure all angles and networks perfectly.",
  },
  {
    icon: BadgePercent,
    title: "Affordable Prices",
    desc: "Competitive pricing options for budget home kits as well as large enterprise projects.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    desc: "Lifetime customer care and rapid technical assistance whenever you face viewing or system issues.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Quick product delivery and swift dispatch for installations throughout Sri Lanka.",
  },
  {
    icon: Lock,
    title: "Reliable Security Solutions",
    desc: "Tailor-made system architectures built specifically for your home, shop, or company structure.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden" id="why-choose-us">
      {/* Background glow circle */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-primary font-bold text-xs uppercase tracking-widest mb-3"
          >
            Why Trust Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Why Choose TrustView Security
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-muted text-base"
          >
            We combine high-performance products, expert technicians, and reliable support to deliver peace of mind.
          </motion.p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-card/50 border border-border/60 hover:border-primary/20 p-8 rounded-2xl glow-card transition-all duration-300 flex items-start gap-5"
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0 shadow-md">
                  <Icon className="w-5 h-5" />
                </div>
                
                {/* Advantage content */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
