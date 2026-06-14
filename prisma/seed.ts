import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 1. Clean old data
  await prisma.user.deleteMany().catch(() => {});
  await prisma.product.deleteMany().catch(() => {});
  await prisma.category.deleteMany().catch(() => {});

  console.log("Seeding started...");

  // 2. Create Admin User
  const hashedPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.create({
    data: {
      email: "admin@trustviewsecurity.lk",
      password: hashedPassword,
    },
  });
  console.log(`Admin user created: ${admin.email}`);

  // 3. Create Categories
  const categoriesData = [
    { name: "CCTV Cameras", slug: "cctv-cameras" },
    { name: "Wireless Cameras", slug: "wireless-cameras" },
    { name: "DVR & NVR", slug: "dvr-nvr" },
    { name: "Hard Drives", slug: "hard-drives" },
    { name: "CCTV Accessories", slug: "cctv-accessories" },
    { name: "Network Equipment", slug: "network-equipment" },
    { name: "Security Systems", slug: "security-systems" },
  ];

  const categoriesMap: Record<string, string> = {};

  for (const cat of categoriesData) {
    const createdCat = await prisma.category.create({
      data: cat,
    });
    categoriesMap[createdCat.name] = createdCat.id;
  }
  console.log("Categories created!");

  // 4. Create Products
  const productsData = [
    {
      name: "2MP Indoor Dome Camera",
      slug: "2mp-indoor-dome-camera",
      description: "Full HD 1080p resolution dome camera with smart IR night vision up to 20m. Ideal for home ceilings and office interiors.",
      price: 7500,
      categoryName: "CCTV Cameras",
      specs: ["1080p Full HD Resolution", "2.8mm Fixed Lens", "Smart IR Night Vision (20m)", "Plastic Body", "2 Year Warranty"],
      featured: true,
    },
    {
      name: "5MP Outdoor Bullet Camera",
      slug: "5mp-outdoor-bullet-camera",
      description: "High-definition 5MP outdoor security camera. IP67 weatherproof rating, heavy metal housing, and advanced night vision up to 30m.",
      price: 12500,
      categoryName: "CCTV Cameras",
      specs: ["5 Megapixel HD Resolution", "3.6mm Lens", "EXIR 2.0 Night Vision (30m)", "IP67 Weatherproof Rating", "Metal Body", "2 Year Warranty"],
      featured: true,
    },
    {
      name: "360° Smart Wireless Camera",
      slug: "360-smart-wireless-camera",
      description: "Wi-Fi enabled indoor smart camera. Features motor-driven 360° panoramic view, motion tracking, two-way audio talk, and direct mobile notifications.",
      price: 14000,
      categoryName: "Wireless Cameras",
      specs: ["1080p Resolution", "Pan & Tilt (360° horizontal)", "Two-Way Audio Talkback", "MicroSD card slot (up to 256GB)", "Mobile App (iOS/Android)", "1 Year Warranty"],
      featured: true,
    },
    {
      name: "8-Channel Premium NVR",
      slug: "8-channel-premium-nvr",
      description: "Ultra HD NVR recording system for IP network cameras. Supports up to 8 channels, 4K video output, H.265+ compression, and online remote viewing.",
      price: 29500,
      categoryName: "DVR & NVR",
      specs: ["8-Channel Input", "Supports up to 8MP (4K) IP Cameras", "H.265+ Video Compression", "HDMI/VGA Video Output", "Mobile Live View", "2 Year Warranty"],
      featured: true,
    },
    {
      name: "4-Channel HD DVR",
      slug: "4-channel-hd-dvr",
      description: "Reliable 4-channel DVR system for analog HD cameras. Supports remote mobile configuration and cloud backups.",
      price: 15500,
      categoryName: "DVR & NVR",
      specs: ["4-Channel Input", "1080p Lite Recording", "HDMI/VGA Output", "1 SATA Interface (up to 6TB)", "2 Year Warranty"],
      featured: false,
    },
    {
      name: "1TB Surveillance Hard Drive",
      slug: "1tb-surveillance-hard-drive",
      description: "WD Purple / Seagate Skyhawk 1TB storage drive optimized specifically for 24/7 continuous CCTV recording systems.",
      price: 16500,
      categoryName: "Hard Drives",
      specs: ["1TB Storage Capacity", "SATA 6 Gb/s Interface", "Optimized for 24/7 Surveillance", "AllFrame Technology", "3 Year Warranty"],
      featured: false,
    },
    {
      name: "2TB Surveillance Hard Drive",
      slug: "2tb-surveillance-hard-drive",
      description: "WD Purple / Seagate Skyhawk 2TB storage drive. Engineered for high-definition security recording loops.",
      price: 24000,
      categoryName: "Hard Drives",
      specs: ["2TB Storage Capacity", "SATA 6 Gb/s Interface", "Low power consumption", "Surveillance-grade firmware", "3 Year Warranty"],
      featured: false,
    },
    {
      name: "12V 10A Central Power Box",
      slug: "12v-10a-central-power-box",
      description: "Multi-channel power distribution unit to power up to 9 cameras from a single central point with fuse protection.",
      price: 4500,
      categoryName: "CCTV Accessories",
      specs: ["12V DC Output", "10 Amp Total Capacity", "9 Individually Fused Channels", "LED Status Indicators", "Metal Cabinet Lock"],
      featured: false,
    },
    {
      name: "CCTV Cabling UTP Cat6 (100m)",
      slug: "cctv-cabling-utp-cat6-100m",
      description: "High grade pure copper UTP Cat6 cable roll. Designed for long runs and noise-free video signals.",
      price: 9800,
      categoryName: "Network Equipment",
      specs: ["Cat6 UTP Cable", "100 Meter Roll", "Pure Copper Conductors", "Low attenuation", "Suitable for IP cameras"],
      featured: false,
    },
    {
      name: "4-Port PoE Switch Hub",
      slug: "4-port-poe-switch-hub",
      description: "Fast Ethernet PoE switch to power and connect up to 4 IP cameras directly using single network cables.",
      price: 8500,
      categoryName: "Network Equipment",
      specs: ["4 PoE Ports + 2 Uplink Ports", "65W Total PoE Budget", "802.3af/at standard compliance", "Extend mode up to 250m", "1 Year Warranty"],
      featured: false,
    },
  ];

  for (const prod of productsData) {
    const categoryId = categoriesMap[prod.categoryName];
    if (categoryId) {
      await prisma.product.create({
        data: {
          name: prod.name,
          slug: prod.slug,
          description: prod.description,
          price: prod.price,
          categoryId: categoryId,
          specs: prod.specs,
          featured: prod.featured,
        },
      });
    }
  }

  console.log("Products seeded successfully!");
  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
