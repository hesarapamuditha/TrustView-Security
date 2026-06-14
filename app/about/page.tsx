import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Heart, UserCheck, ThumbsUp, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | TrustView Security",
  description:
    "Learn about TrustView Security. We supply and install premium CCTV systems, security cameras, and accessories for home and business premises across Sri Lanka.",
};

const focusAreas = [
  {
    icon: ShieldCheck,
    title: "Quality Products",
    desc: "We supply only original cameras, NVRs, and accessories from leading global brands with manufacturer warranty.",
  },
  {
    icon: UserCheck,
    title: "Professional Support",
    desc: "Our technical experts provide lifetime assistance, app sync configs, and password recovery services.",
  },
  {
    icon: ThumbsUp,
    title: "Reliable Installation",
    desc: "Expert wiring, neat conduits, zero hanging cables, and optimal camera angles are our standard practices.",
  },
  {
    icon: Heart,
    title: "Affordable Solutions",
    desc: "Custom pricing configurations for budget kits as well as complex enterprise security infrastructures.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 relative overflow-hidden">
      {/* Background glow visual elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Text block */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-primary font-bold text-xs uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full w-fit">
              Who We Are
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase">
              About TrustView Security
            </h1>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              TrustView Security provides trusted CCTV camera solutions, accessories, and professional setup services for homes and businesses across Sri Lanka.
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Operating as a specialized online shop and service provider, we eliminate the overhead costs of physical storefronts to bring the highest-quality security cameras directly to your doorstep at competitive prices, backed by local expert technicians.
            </p>
          </div>

          {/* Visual block */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-square rounded-2xl bg-secondary/50 border border-border p-8 flex flex-col justify-center items-center gap-6 glow-card">
              <div className="relative w-28 h-28">
                <Image
                  src="/logo.png"
                  alt="TrustView Security"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-center">
                <h4 className="text-white font-bold text-base">TrustView Security</h4>
                <p className="text-xs text-muted mt-1">Sri Lanka Surveillance Experts</p>
              </div>
              
              {/* Corner Decorative Accents */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-primary/40" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-primary/40" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-primary/40" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-primary/40" />
            </div>
          </div>
        </div>

        {/* Mission Statement Block */}
        <div className="relative bg-secondary/80 border border-primary/20 rounded-3xl p-8 sm:p-12 text-center mb-24 max-w-4xl mx-auto glow-card">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-35" />
          
          <div className="relative z-10 flex flex-col items-center gap-4">
            <span className="text-primary font-bold text-xs uppercase tracking-wider">Our Core Mission</span>
            <blockquote className="text-xl sm:text-2xl font-extrabold text-white tracking-wide italic">
              &ldquo;Making security accessible and reliable.&rdquo;
            </blockquote>
            <p className="text-xs sm:text-sm text-muted max-w-xl">
              We strive to empower every homeowner and business in Sri Lanka with smart, robust, and cost-effective camera monitoring solutions to ensure total peace of mind.
            </p>
          </div>
        </div>

        {/* Focus Areas Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
              Our Key Pillars
            </h2>
            <p className="text-sm text-muted mt-2">
              Every package we sell and install stands on our commitment to professional excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {focusAreas.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border/80 p-6 rounded-2xl flex flex-col gap-4 hover:border-primary/25 transition-all duration-300 glow-card"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base tracking-wide">{item.title}</h3>
                    <p className="text-xs text-muted leading-relaxed mt-2">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-24 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary hover:bg-primary-hover text-black font-extrabold text-sm uppercase tracking-wider transition-colors shadow-lg shadow-primary/20"
          >
            <span>Talk to a Security Expert</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
