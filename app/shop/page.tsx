import { prisma } from "@/lib/prisma";
import ShopClient from "@/components/shop/ShopClient";

// Fallback seed data in case database is not connected/empty during initial run
const FALLBACK_CATEGORIES = [
  { id: "cat-1", name: "CCTV Cameras", slug: "cctv-cameras" },
  { id: "cat-2", name: "Wireless Cameras", slug: "wireless-cameras" },
  { id: "cat-3", name: "DVR & NVR", slug: "dvr-nvr" },
  { id: "cat-4", name: "Hard Drives", slug: "hard-drives" },
  { id: "cat-5", name: "CCTV Accessories", slug: "cctv-accessories" },
  { id: "cat-6", name: "Network Equipment", slug: "network-equipment" },
  { id: "cat-7", name: "Security Systems", slug: "security-systems" },
];

const FALLBACK_PRODUCTS = [
  {
    id: "prod-1",
    name: "2MP Indoor Dome Camera",
    slug: "2mp-indoor-dome-camera",
    description: "Full HD 1080p resolution dome camera with smart IR night vision up to 20m. Ideal for home ceilings and office interiors.",
    price: 7500,
    specs: ["1080p Full HD Resolution", "2.8mm Fixed Lens", "Smart IR Night Vision (20m)", "Plastic Body", "2 Year Warranty"],
    category: { name: "CCTV Cameras", slug: "cctv-cameras" },
  },
  {
    id: "prod-2",
    name: "5MP Outdoor Bullet Camera",
    slug: "5mp-outdoor-bullet-camera",
    description: "High-definition 5MP outdoor security camera. IP67 weatherproof rating, heavy metal housing, and advanced night vision up to 30m.",
    price: 12500,
    specs: ["5 Megapixel HD Resolution", "3.6mm Lens", "EXIR 2.0 Night Vision (30m)", "IP67 Weatherproof Rating", "Metal Body", "2 Year Warranty"],
    category: { name: "CCTV Cameras", slug: "cctv-cameras" },
  },
  {
    id: "prod-3",
    name: "360° Smart Wireless Camera",
    slug: "360-smart-wireless-camera",
    description: "Wi-Fi enabled indoor smart camera. Features motor-driven 360° panoramic view, motion tracking, two-way audio talk, and direct mobile notifications.",
    price: 14000,
    specs: ["1080p Resolution", "Pan & Tilt (360° horizontal)", "Two-Way Audio Talkback", "MicroSD card slot (up to 256GB)", "Mobile App (iOS/Android)", "1 Year Warranty"],
    category: { name: "Wireless Cameras", slug: "wireless-cameras" },
  },
  {
    id: "prod-4",
    name: "8-Channel Premium NVR",
    slug: "8-channel-premium-nvr",
    description: "Ultra HD NVR recording system for IP network cameras. Supports up to 8 channels, 4K video output, H.265+ compression, and online remote viewing.",
    price: 29500,
    specs: ["8-Channel Input", "Supports up to 8MP (4K) IP Cameras", "H.265+ Video Compression", "HDMI/VGA Video Output", "Mobile Live View", "2 Year Warranty"],
    category: { name: "DVR & NVR", slug: "dvr-nvr" },
  },
  {
    id: "prod-5",
    name: "4-Channel HD DVR",
    slug: "4-channel-hd-dvr",
    description: "Reliable 4-channel DVR system for analog HD cameras. Supports remote mobile configuration and cloud backups.",
    price: 15500,
    specs: ["4-Channel Input", "1080p Lite Recording", "HDMI/VGA Output", "1 SATA Interface (up to 6TB)", "2 Year Warranty"],
    category: { name: "DVR & NVR", slug: "dvr-nvr" },
  },
  {
    id: "prod-6",
    name: "1TB Surveillance Hard Drive",
    slug: "1tb-surveillance-hard-drive",
    description: "WD Purple / Seagate Skyhawk 1TB storage drive optimized specifically for 24/7 continuous CCTV recording systems.",
    price: 16500,
    specs: ["1TB Storage Capacity", "SATA 6 Gb/s Interface", "Optimized for 24/7 Surveillance", "AllFrame Technology", "3 Year Warranty"],
    category: { name: "Hard Drives", slug: "hard-drives" },
  },
  {
    id: "prod-7",
    name: "2TB Surveillance Hard Drive",
    slug: "2tb-surveillance-hard-drive",
    description: "WD Purple / Seagate Skyhawk 2TB storage drive. Engineered for high-definition security recording loops.",
    price: 24000,
    specs: ["2TB Storage Capacity", "SATA 6 Gb/s Interface", "Low power consumption", "Surveillance-grade firmware", "3 Year Warranty"],
    category: { name: "Hard Drives", slug: "hard-drives" },
  },
  {
    id: "prod-8",
    name: "12V 10A Central Power Box",
    slug: "12v-10a-central-power-box",
    description: "Multi-channel power distribution unit to power up to 9 cameras from a single central point with fuse protection.",
    price: 4500,
    specs: ["12V DC Output", "10 Amp Total Capacity", "9 Individually Fused Channels", "LED Status Indicators", "Metal Cabinet Lock"],
    category: { name: "CCTV Accessories", slug: "cctv-accessories" },
  },
  {
    id: "prod-9",
    name: "CCTV Cabling UTP Cat6 (100m)",
    slug: "cctv-cabling-utp-cat6-100m",
    description: "High grade pure copper UTP Cat6 cable roll. Designed for long runs and noise-free video signals.",
    price: 9800,
    specs: ["Cat6 UTP Cable", "100 Meter Roll", "Pure Copper Conductors", "Low attenuation", "Suitable for IP cameras"],
    category: { name: "Network Equipment", slug: "network-equipment" },
  },
  {
    id: "prod-10",
    name: "4-Port PoE Switch Hub",
    slug: "4-port-poe-switch-hub",
    description: "Fast Ethernet PoE switch to power and connect up to 4 IP cameras directly using single network cables.",
    price: 8500,
    specs: ["4 PoE Ports + 2 Uplink Ports", "65W Total PoE Budget", "802.3af/at standard compliance", "Extend mode up to 250m", "1 Year Warranty"],
    category: { name: "Network Equipment", slug: "network-equipment" },
  },
];

export const metadata = {
  title: "Shop CCTV Cameras & Security Equipment | TrustView Security",
  description: "Browse and inquire about our wide range of CCTV cameras, wireless cameras, DVRs, NVRs, and security accessories in Sri Lanka.",
};

export default async function ShopPage() {
  let products: any[] = [];
  let categories: any[] = [];

  try {
    // Attempt database fetching
    categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });
    
    products = await prisma.product.findMany({
      include: {
        category: {
          select: {
            name: true,
            slug: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // If database connection works but is empty, use fallbacks
    if (categories.length === 0) {
      categories = FALLBACK_CATEGORIES;
    }
    if (products.length === 0) {
      products = FALLBACK_PRODUCTS;
    }
  } catch (error) {
    console.log("Database connection failed. Using static fallback product catalog.");
    categories = FALLBACK_CATEGORIES;
    products = FALLBACK_PRODUCTS;
  }

  return (
    <ShopClient
      initialProducts={products}
      categories={categories}
    />
  );
}
