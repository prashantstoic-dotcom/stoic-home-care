import type { Metadata } from "next";

import { GoogleTagManager } from '@next/third-parties/google';
import dynamic from "next/dynamic";
import localFont from "next/font/local";
import Header from "../components/Header";
import Footer from "../components/Footer";
const RentModal = dynamic(() => import("../components/modals/RentModal"), { ssr: false });
const BookServiceModal = dynamic(() => import("../components/modals/BookServiceModal"), { ssr: false });
const AskQuestionModal = dynamic(() => import("../components/modals/AskQuestionModal"), { ssr: false });
import ModalGlobals from "../components/ModalGlobals";
import ClientInit from "../components/ClientInit";
import FloatingCTA from "../components/FloatingCTA";
import EnquiryPopup from "../components/EnquiryPopup";

import "../public/css/uno.css";
import "../public/css/base.css";
import "swiper/css";
import "swiper/css/pagination";

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://stoiccare.in'),
  title: "Stoic Home Care | Expert Home Care Services",
  description: "Stoic Home Care provides compassionate, reliable home care - trained patient attendants, elderly care, nurses, mother & baby care, and domestic support. Available 24/7.",
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': "large",
    'max-video-preview': -1,
  },
  openGraph: {
    title: "Stoic Home Care | Expert Home Care Services",
    description: "Stoic Home Care provides compassionate, reliable home care - trained patient attendants, elderly care, nurses, mother & baby care, and domestic support. Available 24/7.",
    type: "website",
    siteName: "Stoic Home Care",
    images: [
      {
        url: "/images/carousel-1.avif",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stoic Home Care | Expert Home Care Services",
    description: "Stoic Home Care provides compassionate, reliable home care - trained patient attendants, elderly care, nurses, mother & baby care, and domestic support. Available 24/7.",
    images: ["/images/carousel-1.avif"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <head></head>
      <body>
        <ClientInit />
        <Header />
        
        <main id="main-content">
          {children}
        </main>
        
        <Footer />
        <FloatingCTA />
        <EnquiryPopup />

        {/* Global Modals */}
        <ModalGlobals />
        <RentModal />
        <BookServiceModal />
        <AskQuestionModal />

        <GoogleTagManager gtmId="GTM-MZBGCCQ4" />
      </body>
    </html>
  );
}
