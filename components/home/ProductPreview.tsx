"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Camera, HardDrive, Cpu, Radio, ShieldCheck } from "lucide-react";

const featuredProducts = [
  {
    id: 1,
    name: "2MP Indoor Dome Camera",
    category: "CCTV Cameras",
    desc: "HD night vision dome camera, perfect for home and office indoor security monitoring.",
    price: "LKR 7,500",
    icon: Camera,
  },
  {
    id: 2,
    name: "5MP Outdoor Bullet Camera",
    category: "CCTV Cameras",
    desc: "Weatherproof IP67 rating, powerful infrared night vision up to 30m, crystal clear 5MP resolution.",
    price: "LKR 12,500",
    icon: Camera,
  },
  {
    id: 3,
    name: "360° Smart Wireless Camera",
    category: "Wireless Cameras",
    desc: "Wi-Fi smart camera with motion tracking, two-way audio, and real-time mobile app alerts.",
    price: "LKR 14,000",
    icon: Radio,
  },
  {
    id: 4,
    name: "8-Channel Premium NVR",
    category: "DVR & NVR",
    desc: "Supports up to 8 IP cameras, 4K video recording output, and intelligent motion detection triggers.",
    price: "LKR 29,500",
    icon: Cpu,
  },
];

export default function ProductPreview() {
  const whatsappNumber = "94712088090";

  const handleInquiry = (productName: string) => {
    const message = encodeURIComponent(`Hello TrustView Security, I am interested in the "${productName}". Please send me details and pricing.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="relative py-24 bg-[#0a0a0a]" id="products-preview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-primary font-bold text-xs uppercase tracking-widest mb-3"
            >
              Featured Equipment
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            >
              Premium Security Cameras & Hardware
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="shrink-0"
          >
            <Link
              href="/shop"
              className="px-6 py-3 rounded-xl bg-secondary hover:bg-secondary-hover border border-border text-white text-sm font-semibold transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
            >
              View Full Catalog
            </Link>
          </motion.div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-card border border-border/80 rounded-2xl p-6 flex flex-col justify-between group hover:border-primary/20 transition-all duration-300"
              >
                <div>
                  {/* Image Placeholder Visual */}
                  <div className="w-full aspect-square bg-[#0f0f0f] border border-border rounded-xl mb-6 flex items-center justify-center relative overflow-hidden group-hover:bg-[#141414] transition-colors">
                    {/* Corner accents */}
                    <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-primary/20 group-hover:border-primary/50 transition-colors" />
                    <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-primary/20 group-hover:border-primary/50 transition-colors" />
                    <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-primary/20 group-hover:border-primary/50 transition-colors" />
                    <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-primary/20 group-hover:border-primary/50 transition-colors" />
                    
                    <IconComponent className="w-16 h-16 text-muted group-hover:text-primary transition-colors duration-300" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-wider border border-primary/20">
                      {product.category}
                    </span>
                  </div>

                  {/* Product Details */}
                  <h3 className="text-white font-bold text-base tracking-wide group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed mt-2 line-clamp-2">
                    {product.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs text-muted font-medium">Retail Price</span>
                    <span className="text-primary font-extrabold text-base">{product.price}</span>
                  </div>

                  <button
                    onClick={() => handleInquiry(product.name)}
                    className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-primary/10 hover:shadow-primary/30 flex items-center justify-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>WhatsApp Inquiry</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
