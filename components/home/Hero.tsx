"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Shield, Eye, Smartphone, Video, CheckCircle } from "lucide-react";

export default function Hero() {
  const whatsappNumber = "94712088090";
  const defaultMessage = encodeURIComponent("Hello TrustView Security, I need a quote for a CCTV system.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#050505]">
      {/* Background Grid & Radial Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      {/* Blue neon gradients */}
      <div className="absolute top-1/4 left-1/10 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Heading & Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border-primary/20 text-xs font-semibold tracking-wider text-primary uppercase w-fit mx-auto lg:mx-0 mb-6"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Sri Lanka&apos;s Premium Security Provider</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Smart CCTV <br className="hidden sm:block" />
            <span className="text-primary animate-glow">Security Solutions</span> <br />
            for Home & Business
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Protect what matters most with trusted CCTV systems, professional installation, and premium security accessories.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary hover:bg-primary-hover text-black font-bold text-center transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5"
            >
              Get Free Quote
            </Link>
            
            <Link
              href="/shop"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-secondary hover:bg-secondary-hover text-white font-semibold text-center border border-border transition-all duration-300 hover:-translate-y-0.5"
            >
              Shop Cameras
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] font-semibold text-center border border-[#25D366]/20 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <span>WhatsApp Now</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Visual Tech Display */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[420px] aspect-square rounded-2xl bg-secondary/40 border border-border/80 flex items-center justify-center p-8 glow-card overflow-hidden"
          >
            {/* Cyber Grid background inner */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,174,239,0.1),transparent_70%)]" />
            
            {/* Pulsing Concentric Circles */}
            <div className="absolute w-[80%] h-[80%] border border-primary/10 rounded-full animate-ping opacity-20" style={{ animationDuration: '3s' }} />
            <div className="absolute w-[60%] h-[60%] border border-primary/20 rounded-full animate-pulse" />
            <div className="absolute w-[40%] h-[40%] border border-primary/30 rounded-full border-dashed" />
            
            {/* Floating Info Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-8 left-4 glass px-3.5 py-2 rounded-xl flex items-center gap-2 border-primary/30"
            >
              <Eye className="w-4 h-4 text-primary" />
              <span className="text-[10px] sm:text-xs font-medium text-white">Live Monitoring</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-12 right-2 glass px-3.5 py-2 rounded-xl flex items-center gap-2 border-primary/30"
            >
              <Smartphone className="w-4 h-4 text-primary" />
              <span className="text-[10px] sm:text-xs font-medium text-white">Mobile Access</span>
            </motion.div>

            {/* Scanning Line Effect */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent animate-[bounce_4s_infinite] opacity-60" />

            {/* Core Logo/CCTV Image Display */}
            <div className="relative z-10 w-[70%] aspect-square flex flex-col justify-center items-center gap-4 bg-black rounded-full border border-primary/40 p-6 shadow-inner shadow-primary/10">
              <div className="relative w-28 h-28 overflow-hidden rounded-full">
                <Image
                  src="/logo.png"
                  alt="TrustView Security"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/20">
                <Video className="w-3.5 h-3.5 animate-pulse" />
                <span>Active Protection</span>
              </div>
            </div>

            {/* Corner Decorative Borders */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-primary/40" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
