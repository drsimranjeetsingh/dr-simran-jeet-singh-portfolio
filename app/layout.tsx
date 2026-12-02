import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drsimranjeetsingh.com"),
  title: {
    default: "Dr. Simran Jeet Singh | Aesthetic Dentist in Gandhinagar & Ahmedabad",
    template: "%s | Dr. Simran Jeet Singh",
  },
  description:
    "Dr. Simran Jeet Singh, aesthetic dentist at SJ Dental Care, Kudasan, Gandhinagar. Smile design, veneers, whitening and family dental care, open every day.",
  keywords: [
    "Dr. Simran Jeet Singh",
    "SJ Dental Care",
    "Dentist in Kudasan",
    "Aesthetic dentist",
    "Cosmetic dentist",
    "Smile design",
    "Teeth whitening",
    "Veneers",
    "Gandhinagar dentist",
    "Dental clinic in Gandhinagar",
    "Ahmedabad dentist",
  ],
  authors: [{ name: "Dr. Simran Jeet Singh" }],
  creator: "Dr. Simran Jeet Singh",
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://drsimranjeetsingh.com",
    title: "Dr. Simran Jeet Singh | Aesthetic Dentist in Gandhinagar & Ahmedabad",
    description:
      "Smile design, veneers, teeth whitening, and cosmetic dentistry with ethical, evidence-based care.",
    siteName: "Dr. Simran Jeet Singh",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Simran Jeet Singh | Aesthetic Dentist",
    description:
      "Smile design, veneers, teeth whitening, and cosmetic dentistry in Gandhinagar & Ahmedabad.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import SmoothScroll from "@/components/SmoothScroll";
import { clinicJsonLd, toJsonLdString } from "@/lib/clinic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLdString(clinicJsonLd()) }}
        />
      </body>
    </html>
  );
}