import { Metadata } from "next";
import { Phone, Mail, MapPin, MessageSquare, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | TrustView Security",
  description:
    "Get in touch with TrustView Security. Submit an inquiry form, chat with us on WhatsApp, or call us directly at 071 208 8090 for expert CCTV consultations across Sri Lanka.",
};

export default function ContactPage() {
  const whatsappNumber = "94712088090";
  const defaultMessage = encodeURIComponent("Hello TrustView Security, I would like to get information about your CCTV systems.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 relative overflow-hidden">
      {/* Background soft glowing accent */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/5 blur-3xl pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase mt-4">
            Contact TrustView Security
          </h1>
          <p className="mt-4 text-muted text-sm sm:text-base">
            Have questions about cameras, pricing, or installations? Our team is ready to assist you. Select a contact method below.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Info cards (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* WhatsApp Card */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border/80 hover:border-[#25D366]/40 p-6 rounded-2xl flex items-start gap-4 transition-all duration-300 group glow-card"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base tracking-wide group-hover:text-[#25D366] transition-colors">
                  Chat on WhatsApp
                </h3>
                <p className="text-xs text-muted leading-relaxed mt-1">
                  Fastest response. Ideal for sending layouts, camera pictures, and quick queries.
                </p>
                <span className="text-xs text-[#25D366] font-semibold mt-3 block">
                  071 208 8090 (Click to Chat) &rarr;
                </span>
              </div>
            </a>

            {/* Direct Call Card */}
            <a
              href="tel:0712088090"
              className="bg-card border border-border/80 hover:border-primary/40 p-6 rounded-2xl flex items-start gap-4 transition-all duration-300 group glow-card"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 fill-current" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base tracking-wide group-hover:text-primary transition-colors">
                  Call Us Directly
                </h3>
                <p className="text-xs text-muted leading-relaxed mt-1">
                  Speak with a technician to discuss configurations, installation dates, or specifications.
                </p>
                <span className="text-xs text-primary font-semibold mt-3 block">
                  071 208 8090 (Click to Dial) &rarr;
                </span>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:info@trustviewsecurity.lk"
              className="bg-card border border-border/80 hover:border-primary/40 p-6 rounded-2xl flex items-start gap-4 transition-all duration-300 group glow-card"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base tracking-wide group-hover:text-primary transition-colors">
                  Email Inquiry
                </h3>
                <p className="text-xs text-muted leading-relaxed mt-1">
                  Send corporate RFP documents, quote proposals, or purchase orders.
                </p>
                <span className="text-xs text-primary font-semibold mt-3 block">
                  info@trustviewsecurity.lk &rarr;
                </span>
              </div>
            </a>

            {/* Location disclaimer */}
            <div className="bg-card border border-border/50 p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary text-muted border border-border flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm sm:text-base tracking-wide">
                  Service Area
                </h3>
                <p className="text-xs text-muted leading-relaxed mt-1">
                  Operating online and providing professional setups and deliveries across Sri Lanka. No physical store walk-ins.
                </p>
                <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-primary font-semibold mt-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Islandwide Deliveries &amp; Installations</span>
                </div>
              </div>
            </div>

          </div>

          {/* Contact form (Right) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>
    </div>
  );
}
