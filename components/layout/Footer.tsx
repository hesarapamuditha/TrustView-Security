"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "94712088090";
  const defaultMessage = encodeURIComponent("Hello TrustView Security, I need information about CCTV systems.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <footer className="bg-secondary border-t border-border mt-auto pt-16 pb-8 relative overflow-hidden">
      {/* Background soft glowing accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 blur-3xl pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand/About Col */}
          <div className="flex flex-col gap-4">
            <div className="relative w-40 h-10 mb-2">
              <Image
                src="/logo.png"
                alt="TrustView Security"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              TrustView Security is a premium online CCTV store and professional installation service provider. We protect what matters most with trusted, smart security solutions across Sri Lanka.
            </p>
            <div className="flex items-center gap-2 text-primary font-medium text-xs mt-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Professional CCTV Installation & Setup</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative pl-3 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[3px] before:h-4 before:bg-primary">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li>
                <Link href="/" className="text-muted hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-muted hover:text-primary transition-colors">
                  Shop Cameras
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted hover:text-primary transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative pl-3 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[3px] before:h-4 before:bg-primary">
              Our Services
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm">
              <li>
                <Link href="/services#installation" className="text-muted hover:text-primary transition-colors">
                  CCTV Installation
                </Link>
              </li>
              <li>
                <Link href="/services#nvr-setup" className="text-muted hover:text-primary transition-colors">
                  DVR / NVR Setup & Config
                </Link>
              </li>
              <li>
                <Link href="/services#home-security" className="text-muted hover:text-primary transition-colors">
                  Smart Home Security
                </Link>
              </li>
              <li>
                <Link href="/services#office-security" className="text-muted hover:text-primary transition-colors">
                  Office Security Solutions
                </Link>
              </li>
              <li>
                <Link href="/services#maintenance" className="text-muted hover:text-primary transition-colors">
                  CCTV Maintenance & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative pl-3 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[3px] before:h-4 before:bg-primary">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:0712088090" className="text-white hover:text-primary transition-colors">
                    071 208 8090
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted hover:text-primary transition-colors mt-0.5"
                  >
                    Chat on WhatsApp (Click here)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@trustviewsecurity.lk" className="text-white hover:text-primary transition-colors">
                  info@trustviewsecurity.lk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted">
                  Online Store & Services Islandwide Sri Lanka (No physical office)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted text-center md:text-left">
            &copy; {currentYear} TrustView Security. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <span>Securing homes & businesses in Sri Lanka</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
          </div>
        </div>
      </div>
    </footer>
  );
}
