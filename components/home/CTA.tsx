"use client";

import { motion } from "framer-motion";
import { MessageSquare, ShieldAlert } from "lucide-react";

export default function CTA() {
  const whatsappNumber = "94712088090";
  const defaultMessage = encodeURIComponent("Hello TrustView Security, I am interested in your CCTV installation and products. Please contact me.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <section className="relative py-20 bg-[#050505] overflow-hidden" id="cta">
      {/* Background glow circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative bg-secondary/80 border border-primary/20 rounded-3xl p-8 sm:p-16 text-center glow-card overflow-hidden"
        >
          {/* Cyber Grid background inner */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30 pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Tech Icon */}
            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mx-auto mb-6 shadow-md shadow-primary/5">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              Need CCTV for Your <br /> Home or Business?
            </h2>
            
            <p className="mt-6 text-sm sm:text-base text-muted leading-relaxed">
              Get in touch with us today for a free expert consultation. Our team will recommend and design the perfect surveillance architecture for your premises.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-sm uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#25D366]/20 hover:shadow-[#25D366]/40 flex items-center justify-center gap-2.5 hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
              
              <a
                href="tel:0712088090"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-card hover:bg-card-hover border border-border text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>Call 071 208 8090</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
