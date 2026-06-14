import { Metadata } from "next";
import Link from "next/link";
import { Wrench, Settings, Home, Briefcase, CameraOff, Network, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Professional CCTV & Security Services | TrustView Security",
  description:
    "Explore our services: Professional CCTV installation, DVR/NVR configuration, home and office security integration, repairs, and network cabling across Sri Lanka.",
};

const services = [
  {
    id: "installation",
    icon: Wrench,
    title: "CCTV Installation & Cabling",
    description:
      "Get clean, neat, and highly professional cable running and camera mounting. Our experts ensure all blind spots are covered and cables are safely concealed using high-grade conduits.",
    benefits: [
      "Concealed neat wiring with PVC casings",
      "Optimal camera angle positioning",
      "Weather-resistant outdoor mountings",
      "Surge and electrical shock protection setups",
    ],
  },
  {
    id: "nvr-setup",
    icon: Settings,
    title: "DVR / NVR Setup & Networking",
    description:
      "Configuration of your digital recorders for 24/7 video capture, storage allocation, and internet synchronization. Access your camera feeds remotely on mobile and laptop.",
    benefits: [
      "Dynamic IP configuration for remote view",
      "Mobile app setup (Hik-Connect, gDMSS, etc.)",
      "Motion detection and email alert triggers",
      "Hard drive health checks & storage tuning",
    ],
  },
  {
    id: "home-security",
    icon: Home,
    title: "Smart Home Security Systems",
    description:
      "Integrate wireless smart cameras, video doorbells, and perimeter alarms to secure your family. Perfect for houses, apartments, and villas.",
    benefits: [
      "Two-way voice communication integration",
      "360-degree motorized pan & tilt views",
      "Instant movement alert notifications",
      "Cloud storage backup configuration",
    ],
  },
  {
    id: "office-security",
    icon: Briefcase,
    title: "Office & Business Security",
    description:
      "Custom security architectures for showrooms, warehouses, offices, factories, and schools. Centralized monitoring stations and server racks setup.",
    benefits: [
      "Multi-user view permission setups",
      "PTZ camera integration with patrol paths",
      "Rack cabinet & UPS power backup assembly",
      "Time-lapse security setups for warehouses",
    ],
  },
  {
    id: "repair",
    icon: CameraOff,
    title: "Camera & Recorder Repair",
    description:
      "Diagnostic and repair services for flickering cameras, non-recording DVRs, storage errors, power adapter failures, and lightning damages.",
    benefits: [
      "Component-level camera diagnostic",
      "Power supply replacing and troubleshooting",
      "System password recovery & resetting",
      "Firmware updates to fix system loops",
    ],
  },
  {
    id: "cabling",
    icon: Network,
    title: "Network & Fiber Cabling",
    description:
      "Structured Cat6 LAN cabling and Fiber Optic patch connections. Connect your IP cameras over long distances with zero latency and high noise immunity.",
    benefits: [
      "High-speed PoE switch installations",
      "UTP Cat6 structure cabling with testing",
      "Wireless bridge setups for remote segments",
      "Server cabinet management & patch panels",
    ],
  },
];

export default function ServicesPage() {
  const whatsappNumber = "94712088090";

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-xs uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
            Our Expertise
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase mt-4">
            Security Services &amp; Installations
          </h1>
          <p className="mt-4 text-muted text-sm sm:text-base">
            Professional security solutions customized for homes, estates, retail showrooms, and office spaces throughout Sri Lanka.
          </p>
        </div>

        {/* Services Stack */}
        <div className="flex flex-col gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            const serviceWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Hello TrustView Security, I would like to inquire about your "${service.title}" service.`
            )}`;

            return (
              <div
                key={service.id}
                id={service.id}
                className={`flex flex-col lg:flex-row gap-10 p-8 sm:p-12 rounded-3xl bg-card border border-border/80 glow-card relative scroll-mt-28 justify-between items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Visual Representation */}
                <div className="w-full lg:w-[40%] aspect-video lg:aspect-square bg-[#0f0f0f] border border-border rounded-2xl flex flex-col items-center justify-center relative group overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,174,239,0.05),transparent_70%)]" />
                  <Icon className="w-20 h-20 text-muted group-hover:text-primary transition-colors duration-500" />
                  
                  {/* Decorative index badge */}
                  <span className="absolute top-4 right-4 text-white/5 font-black text-6xl select-none">
                    0{index + 1}
                  </span>
                </div>

                {/* Text Details */}
                <div className="w-full lg:w-[55%] flex flex-col gap-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-wide">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-muted leading-relaxed mt-4">
                      {service.description}
                    </p>
                  </div>

                  {/* Benefits checklist */}
                  <div>
                    <h3 className="text-xs text-primary font-bold uppercase tracking-wider mb-3">Key Inclusions</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-3 mt-4">
                    <a
                      href={serviceWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-md shadow-[#25D366]/10"
                    >
                      Inquire on WhatsApp
                    </a>
                    
                    <Link
                      href="/contact"
                      className="px-5 py-3 rounded-xl bg-secondary hover:bg-secondary-hover border border-border text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1 hover:border-primary/25"
                    >
                      <span>Get Site Visit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
