"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  categoryName?: string;
  image?: string | null;
}

interface InquiryStore {
  items: ProductItem[];
  addItem: (product: ProductItem) => void;
  removeItem: (productId: string) => void;
  clearStore: () => void;
  getWhatsAppLink: () => string;
}

const whatsappNumber = "94712088090";

export const useInquiryStore = create<InquiryStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        const currentItems = get().items;
        const exists = currentItems.some((item) => item.id === product.id);
        if (!exists) {
          set({ items: [...currentItems, product] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.id !== productId) });
      },

      clearStore: () => {
        set({ items: [] });
      },

      getWhatsAppLink: () => {
        const items = get().items;
        if (items.length === 0) {
          const defaultText = "Hello TrustView Security, I would like to get information about your CCTV systems.";
          return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultText)}`;
        }

        let message = "Hello TrustView Security, I am interested in inquiring about the following CCTV products:\n\n";
        items.forEach((item, index) => {
          message += `${index + 1}. ${item.name} - LKR ${item.price.toLocaleString()}\n`;
        });
        message += "\nPlease let me know availability and custom installation pricing.";
        
        return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      },
    }),
    {
      name: "trustview-inquiry-store",
    }
  )
);
