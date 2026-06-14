"use client";

import { useState } from "react";
import {
  ListTodo,
  Plus,
  Trash2,
  CheckCircle2,
  LogOut,
  FolderPlus,
  Tag,
  Hammer,
  DollarSign,
  Info,
  Clock,
  ExternalLink,
} from "lucide-react";
import {
  updateInquiryStatus,
  deleteInquiry,
  createProduct,
  deleteProduct,
  createCategory,
} from "@/actions/admin";

interface DBInquiry {
  id: string;
  name: string;
  phone: string;
  serviceNeeded: string | null;
  message: string;
  status: string;
  createdAt: Date;
}

interface DBProduct {
  id: string;
  name: string;
  price: number;
  category: {
    name: string;
  };
}

interface DBCategory {
  id: string;
  name: string;
  _count?: {
    products: number;
  };
}

interface DashboardClientProps {
  inquiries: DBInquiry[];
  products: DBProduct[];
  categories: DBCategory[];
}

export default function DashboardClient({
  inquiries,
  products,
  categories,
}: DashboardClientProps) {
  const [activeTab, setActiveTab] = useState<"inquiries" | "products" | "categories">("inquiries");
  const [inquiryActionPending, setInquiryActionPending] = useState<string | null>(null);
  const [formFeedback, setFormFeedback] = useState<{ success: boolean; message: string } | null>(null);

  // Sign out handler using simple NextAuth signout redirection
  const handleSignOut = async () => {
    // Dynamically trigger next-auth client side logout via window redirection or direct post
    const response = await fetch("/api/auth/signout", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ callbackUrl: "/" }),
    });
    if (response.ok) {
      window.location.href = "/";
    }
  };

  const handleInquiryStatus = async (id: string, status: string) => {
    setInquiryActionPending(id);
    const res = await updateInquiryStatus(id, status);
    setInquiryActionPending(null);
    if (res.success) {
      setFormFeedback({ success: true, message: res.message });
    }
  };

  const handleInquiryDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    setInquiryActionPending(id);
    const res = await deleteInquiry(id);
    setInquiryActionPending(null);
    if (res.success) {
      setFormFeedback({ success: true, message: res.message });
    }
  };

  const handleProductSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const res = await createProduct(formData);
    if (res.success) {
      e.currentTarget.reset();
      setFormFeedback({ success: true, message: res.message });
    } else {
      setFormFeedback({ success: false, message: res.message });
    }
  };

  const handleProductDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    const res = await deleteProduct(id);
    if (res.success) {
      setFormFeedback({ success: true, message: res.message });
    }
  };

  const handleCategorySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const res = await createCategory(formData);
    if (res.success) {
      e.currentTarget.reset();
      setFormFeedback({ success: true, message: res.message });
    } else {
      setFormFeedback({ success: false, message: res.message });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Dashboard Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-border pb-8 mb-10">
          <div>
            <span className="text-primary font-bold text-xs uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
              System Admin
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-3">
              TRUSTVIEW CONTROL CENTER
            </h1>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {/* Card 1 */}
          <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
              <ListTodo className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-muted block uppercase tracking-wider">Total Inquiries</span>
              <span className="text-2xl font-black text-white">{inquiries.length}</span>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
              <Hammer className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-muted block uppercase tracking-wider">Products Count</span>
              <span className="text-2xl font-black text-white">{products.length}</span>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
              <Tag className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-muted block uppercase tracking-wider">Categories</span>
              <span className="text-2xl font-black text-white">{categories.length}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border mb-8 gap-4 overflow-x-auto">
          <button
            onClick={() => {
              setActiveTab("inquiries");
              setFormFeedback(null);
            }}
            className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative transition-colors ${
              activeTab === "inquiries" ? "text-primary" : "text-muted hover:text-white"
            }`}
          >
            Inquiries
            {activeTab === "inquiries" && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab("products");
              setFormFeedback(null);
            }}
            className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative transition-colors ${
              activeTab === "products" ? "text-primary" : "text-muted hover:text-white"
            }`}
          >
            Products
            {activeTab === "products" && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab("categories");
              setFormFeedback(null);
            }}
            className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider relative transition-colors ${
              activeTab === "categories" ? "text-primary" : "text-muted hover:text-white"
            }`}
          >
            Categories
            {activeTab === "categories" && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />
            )}
          </button>
        </div>

        {/* Feedback Banner */}
        {formFeedback && (
          <div
            className={`p-4 rounded-xl flex items-center gap-3 text-xs sm:text-sm font-medium mb-6 ${
              formFeedback.success
                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                : "bg-red-500/10 border border-red-500/20 text-red-400"
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{formFeedback.message}</span>
          </div>
        )}

        {/* Tab Content Panels */}
        <div>
          {/* TAB 1: Inquiries list */}
          {activeTab === "inquiries" && (
            <div className="flex flex-col gap-6">
              {inquiries.length === 0 ? (
                <div className="text-center py-20 bg-card border border-border rounded-2xl max-w-md mx-auto w-full">
                  <Info className="w-12 h-12 text-muted mx-auto mb-4" />
                  <h3 className="text-white font-bold">No Inquiries Received</h3>
                  <p className="text-xs text-muted mt-2">When clients fill the contact form, they show up here.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className={`bg-card border p-6 rounded-2xl flex flex-col sm:flex-row justify-between gap-6 ${
                        inq.status === "COMPLETED" ? "border-border/40 opacity-75" : "border-primary/20"
                      }`}
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-bold text-white">{inq.name}</h3>
                          <span
                            className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${
                              inq.status === "COMPLETED"
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                          <a href={`tel:${inq.phone}`} className="hover:text-primary transition-colors flex items-center gap-1">
                            <span>Phone: {inq.phone}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <span>|</span>
                          <span>Service: <strong className="text-white">{inq.serviceNeeded}</strong></span>
                          <span>|</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(inq.createdAt).toLocaleDateString()}</span>
                          </span>
                        </div>

                        <p className="text-sm text-white/90 leading-relaxed bg-[#0c0c0c] border border-border p-3 rounded-xl mt-2">
                          {inq.message}
                        </p>
                      </div>

                      <div className="flex sm:flex-col gap-2 justify-end self-start sm:self-center shrink-0 w-full sm:w-auto">
                        {inq.status !== "COMPLETED" && (
                          <button
                            onClick={() => handleInquiryStatus(inq.id, "COMPLETED")}
                            disabled={inquiryActionPending === inq.id}
                            className="flex-1 sm:flex-initial px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer disabled:opacity-50"
                          >
                            Mark Completed
                          </button>
                        )}
                        <button
                          onClick={() => handleInquiryDelete(inq.id)}
                          disabled={inquiryActionPending === inq.id}
                          className="flex-1 sm:flex-initial px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Products panel */}
          {activeTab === "products" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Product List */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <h2 className="text-lg font-bold text-white mb-2">Existing Products ({products.length})</h2>
                {products.length === 0 ? (
                  <div className="text-center py-10 bg-card border border-border rounded-xl">
                    <p className="text-sm text-muted">No products currently in store.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {products.map((prod) => (
                      <div
                        key={prod.id}
                        className="bg-card border border-border p-4 rounded-xl flex items-center justify-between gap-4"
                      >
                        <div>
                          <h3 className="font-bold text-white text-sm sm:text-base">{prod.name}</h3>
                          <div className="flex items-center gap-2 text-xs text-muted mt-1">
                            <span>Category: {prod.category.name}</span>
                            <span>•</span>
                            <span className="text-primary font-semibold">LKR {prod.price.toLocaleString()}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleProductDelete(prod.id)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl transition-colors cursor-pointer"
                          aria-label="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Product Form */}
              <div className="lg:col-span-5 bg-card border border-border p-6 rounded-2xl">
                <h2 className="text-lg font-bold text-white mb-6">Add New Product</h2>
                <form onSubmit={handleProductSubmit} className="flex flex-col gap-4">
                  
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. 5MP Bullet Camera"
                      className="w-full px-3 py-2 bg-secondary border border-border rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm"
                    />
                  </div>

                  {/* Price */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted">Price (LKR)</label>
                    <input
                      type="number"
                      name="price"
                      required
                      placeholder="e.g. 12500"
                      className="w-full px-3 py-2 bg-secondary border border-border rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm"
                    />
                  </div>

                  {/* Category dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted">Category</label>
                    <select
                      name="categoryId"
                      required
                      className="w-full px-3 py-2 bg-secondary border border-border rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm cursor-pointer"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted">Description</label>
                    <textarea
                      name="description"
                      rows={3}
                      required
                      placeholder="Short product overview..."
                      className="w-full px-3 py-2 bg-secondary border border-border rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm resize-none"
                    />
                  </div>

                  {/* Specs */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted">Specs (comma-separated)</label>
                    <input
                      type="text"
                      name="specs"
                      placeholder="e.g. 1080p resolution, IP67 Waterproof, 2 Year Warranty"
                      className="w-full px-3 py-2 bg-secondary border border-border rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm"
                    />
                  </div>

                  {/* Featured checkbox */}
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="checkbox"
                      id="featured"
                      name="featured"
                      value="true"
                      className="w-4 h-4 accent-primary border border-border rounded cursor-pointer"
                    />
                    <label htmlFor="featured" className="text-xs text-white font-bold select-none cursor-pointer">
                      Featured on Home Page
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-primary hover:bg-primary-hover text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer mt-4 flex items-center justify-center gap-1"
                  >
                    <Plus className="w-4 h-4 stroke-[3px]" />
                    <span>Create Product</span>
                  </button>

                </form>
              </div>

            </div>
          )}

          {/* TAB 3: Categories panel */}
          {activeTab === "categories" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Category list */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <h2 className="text-lg font-bold text-white mb-2 font-mono">Existing Categories</h2>
                {categories.length === 0 ? (
                  <p className="text-sm text-muted">No categories defined.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="bg-card border border-border p-4 rounded-xl flex items-center justify-between"
                      >
                        <span className="font-bold text-white text-sm tracking-wide">{cat.name}</span>
                        <span className="px-2 py-0.5 rounded bg-secondary border border-border text-muted text-[10px]">
                          {cat._count?.products || 0} Prod
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Category Form */}
              <div className="lg:col-span-5 bg-card border border-border p-6 rounded-2xl">
                <h2 className="text-lg font-bold text-white mb-6">Create New Category</h2>
                <form onSubmit={handleCategorySubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted">Category Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Wireless Cameras"
                      className="w-full px-3 py-2 bg-secondary border border-border rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-primary hover:bg-primary-hover text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer mt-4 flex items-center justify-center gap-1"
                  >
                    <FolderPlus className="w-4 h-4" />
                    <span>Create Category</span>
                  </button>
                </form>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
