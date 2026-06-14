"use client";

import { motion } from "framer-motion";
import { Wrench, ShieldAlert, BadgeHelp, CheckSquare } from "lucide-react";

const indicators = [
  {
    icon: Wrench,
    title: "Professional Installation",
    desc: "Expert setup by certified team",
  },
  {
    icon: ShieldAlert,
    title: "Premium Quality Products",
    desc: "Gen-2 top brand CCTV equipment",
  },
  {
    icon: BadgeHelp,
    title: "Fast Customer Support",
    desc: "Quick queries and consultations",
  },
  {
    icon: CheckSquare,
    title: "Trusted Security Solutions",
    desc: "Tailored to your needs",
  },
];

export default function TrustIndicators() {
  return (
    <section className="relative z-20 py-8 bg-[#0a0a0a] border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {indicators.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-secondary/40 transition-colors duration-300"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted mt-0.5">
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
