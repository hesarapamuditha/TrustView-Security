"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Wrench, ShieldCheck, Database, Home, Briefcase, Settings, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "CCTV Installation",
    desc: "Complete neat cabling and mounting of security cameras for homes and commercial buildings.",
    link: "/services#installation",
  },
  {
    icon: ShieldCheck,
    title: "CCTV Camera Sales",
    desc: "Shop standard dome, bullet, wireless, and PTZ cameras from top-tier security brands.",
    link: "/shop",
  },
  {
    icon: Database,
    title: "DVR / NVR Setup",
    desc: "Local storage recording system configuration with remote viewing capabilities on mobile and PC.",
    link: "/services#nvr-setup",
  },
  {
    icon: Home,
    title: "Smart Home Security",
    desc: "Integrated wireless and wired cameras that sync with your smart home alarms and sensors.",
    link: "/services#home-security",
  },
  {
    icon: Briefcase,
    title: "Office Security Solutions",
    desc: "Multi-camera setups for commercial spots, offices, warehouses, and factories with centralized control.",
    link: "/services#office-security",
  },
  {
    icon: Settings,
    title: "CCTV Maintenance",
    desc: "Repairs, lens cleaning, camera readjustments, hard drive replacements, and software updates.",
    link: "/services#maintenance",
  },
];

export default function Services() {
  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden" id="services">
      {/* Background visual accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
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
            What We Do
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            Professional Security Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-muted text-base"
          >
            From single-camera setups to comprehensive business systems, we deliver reliable, high-tech security across Sri Lanka.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-card border border-border/80 hover:border-primary/30 p-8 rounded-2xl glow-card transition-all duration-300 flex flex-col group justify-between"
              >
                <div>
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-secondary/80 text-primary border border-border flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-black transition-all duration-300 shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Service Details */}
                  <h3 className="text-xl font-bold text-white mb-3 tracking-wide group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                {/* Service Link */}
                <Link
                  href={service.link}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary group-hover:text-white transition-colors mt-auto w-fit"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
