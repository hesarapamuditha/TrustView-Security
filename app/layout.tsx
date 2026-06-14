import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  title: "TrustView Security | CCTV Cameras & Installation Sri Lanka",
  description:
    "Buy CCTV cameras, accessories, and professional security solutions from TrustView Security. CCTV installation and setup services across Sri Lanka.",
  keywords: [
    "CCTV Sri Lanka",
    "CCTV Installation",
    "Security Cameras",
    "CCTV Shop Sri Lanka",
    "Home Security Cameras",
    "Wireless CCTV",
    "Security System Sri Lanka",
  ],
  authors: [{ name: "TrustView Security" }],
  openGraph: {
    title: "TrustView Security | CCTV Cameras & Installation Sri Lanka",
    description:
      "Buy CCTV cameras, accessories, and professional security solutions from TrustView Security. CCTV installation and setup services across Sri Lanka.",
    url: "https://trustviewsecurity.lk",
    siteName: "TrustView Security",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TrustView Security CCTV & Installation",
      },
    ],
    locale: "en_LK",
    type: "website",
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-primary/30 selection:text-white">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}


