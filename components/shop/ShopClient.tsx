"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Camera, HardDrive, Cpu, Radio, ShieldCheck, X, ShoppingBag, MessageSquare, ListTodo } from "lucide-react";
import { useInquiryStore, ProductItem } from "@/store/useInquiryStore";

interface DBProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  specs: string[];
  category: {
    name: string;
    slug: string;
  };
}

interface DBCategory {
  id: string;
  name: string;
  slug: string;
}

interface ShopClientProps {
  initialProducts: DBProduct[];
  categories: DBCategory[];
}

export default function ShopClient({ initialProducts, categories }: ShopClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<DBProduct | null>(null);
  const [mounted, setMounted] = useState(false);

  // Zustand Store
  const { items, addItem, removeItem, getWhatsAppLink, clearStore } = useInquiryStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter products
  const filteredProducts = initialProducts.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category.slug === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get icon for categories
  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case "cctv-cameras": return Camera;
      case "wireless-cameras": return Radio;
      case "dvr-nvr": return Cpu;
      case "hard-drives": return HardDrive;
      default: return ShieldCheck;
    }
  };

  const handleSingleProductInquiry = (productName: string) => {
    const message = encodeURIComponent(`Hello TrustView Security, I am interested in the "${productName}". Please send me details and availability.`);
    window.open(`https://wa.me/94712088090?text=${message}`, "_blank");
  };

  const isSelectedInInquiry = (productId: string) => {
    return items.some((item) => item.id === productId);
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase">
            CCTV &amp; Security Store
          </h1>
          <p className="mt-4 text-muted text-sm sm:text-base">
            Browse our premium collection of high-resolution security cameras, digital recorders, surveillance storage, and networking accessories.
          </p>
        </div>

        {/* Search & Category Filter Section */}
        <div className="flex flex-col gap-6 mb-12">
          {/* Search bar */}
          <div className="relative max-w-md w-full mx-auto">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-muted" />
            </span>
            <input
              type="text"
              placeholder="Search cameras, NVRs, accessories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-xl text-white placeholder-muted focus:outline-none focus:border-primary/50 text-sm transition-colors duration-300"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                selectedCategory === "all"
                  ? "bg-primary text-black shadow-lg shadow-primary/20"
                  : "bg-secondary text-white hover:bg-secondary-hover border border-border"
              }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat.slug);
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all duration-300 ${
                    selectedCategory === cat.slug
                      ? "bg-primary text-black shadow-lg shadow-primary/20"
                      : "bg-secondary text-white hover:bg-secondary-hover border border-border"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-secondary/20 border border-border/50 rounded-2xl max-w-md mx-auto">
            <ShoppingBag className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg">No products found</h3>
            <p className="text-sm text-muted mt-2">Try adjusting your search query or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => {
              const IconComponent = getCategoryIcon(product.category.slug);
              return (
                <motion.div
                  layout
                  key={product.id}
                  className="bg-card border border-border/80 rounded-2xl p-5 flex flex-col justify-between group hover:border-primary/20 transition-all duration-300 glow-card"
                >
                  <div>
                    {/* Visual box */}
                    <div
                      onClick={() => setSelectedProduct(product)}
                      className="w-full aspect-square bg-[#0f0f0f] border border-border rounded-xl mb-4 flex items-center justify-center relative overflow-hidden cursor-pointer group-hover:bg-[#141414] transition-colors"
                    >
                      <IconComponent className="w-16 h-16 text-muted group-hover:text-primary transition-colors duration-300" />
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-wider border border-primary/20">
                        {product.category.name}
                      </span>
                    </div>

                    {/* Meta */}
                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="text-white font-bold text-base tracking-wide cursor-pointer hover:text-primary transition-colors line-clamp-1"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed mt-2 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-border/50">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-muted font-medium">Price</span>
                      <span className="text-primary font-black text-base">LKR {product.price.toLocaleString()}</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="flex-1 py-2 rounded-lg bg-secondary hover:bg-secondary-hover border border-border text-white text-xs font-semibold transition-colors"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleSingleProductInquiry(product.name)}
                        className="p-2 rounded-lg bg-primary hover:bg-primary-hover text-black transition-colors"
                        aria-label="Direct Inquiry"
                      >
                        <MessageSquare className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Floating Multi-Product Inquiry Summary Bar */}
      <AnimatePresence>
        {mounted && items.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-35 w-[90%] max-w-2xl bg-secondary/95 border border-primary/30 rounded-2xl shadow-xl shadow-primary/5 p-4 flex items-center justify-between gap-4 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center">
                <ListTodo className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">
                  {items.length} Product{items.length > 1 ? "s" : ""} Selected
                </h4>
                <p className="text-xs text-muted">Ready to ask details on WhatsApp.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={clearStore}
                className="text-xs text-muted hover:text-white transition-colors"
              >
                Clear
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Inquire ({items.length})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 m-auto z-50 max-w-2xl h-fit max-h-[90vh] bg-card border border-border rounded-3xl p-6 sm:p-8 overflow-y-auto shadow-2xl flex flex-col gap-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-border">
                <div>
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-wider border border-primary/20">
                    {selectedProduct.category.name}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide mt-2">
                    {selectedProduct.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="w-8 h-8 rounded-lg bg-secondary hover:bg-secondary-hover border border-border text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Main Content Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                {/* Visual block */}
                <div className="w-full aspect-square bg-[#0f0f0f] border border-border rounded-2xl flex items-center justify-center relative">
                  {getCategoryIcon(selectedProduct.category.slug)({ className: "w-20 h-20 text-muted" })}
                </div>

                {/* Specs and details */}
                <div className="flex flex-col gap-4">
                  <div>
                    <h4 className="text-xs text-muted uppercase tracking-wider font-semibold">Description</h4>
                    <p className="text-sm text-white/90 leading-relaxed mt-1">
                      {selectedProduct.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs text-muted uppercase tracking-wider font-semibold">Technical Specifications</h4>
                    <ul className="flex flex-col gap-2 mt-2">
                      {selectedProduct.specs.map((spec, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-white/85">
                          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-muted block">Estimated Pricing</span>
                  <span className="text-2xl font-black text-primary">LKR {selectedProduct.price.toLocaleString()}</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                  {mounted && isSelectedInInquiry(selectedProduct.id) ? (
                    <button
                      onClick={() => removeItem(selectedProduct.id)}
                      className="px-5 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-bold text-xs uppercase tracking-wider transition-colors w-full sm:w-auto text-center"
                    >
                      Remove from Inquiry
                    </button>
                  ) : (
                    <button
                      onClick={() => addItem({
                        id: selectedProduct.id,
                        name: selectedProduct.name,
                        price: selectedProduct.price,
                      })}
                      className="px-5 py-3 rounded-xl bg-secondary hover:bg-secondary-hover border border-border text-white font-bold text-xs uppercase tracking-wider transition-colors w-full sm:w-auto text-center"
                    >
                      Add to Inquiry List
                    </button>
                  )}
                  
                  <button
                    onClick={() => handleSingleProductInquiry(selectedProduct.name)}
                    className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-black font-extrabold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 w-full sm:w-auto text-center"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Inquire on WhatsApp</span>
                  </button>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
