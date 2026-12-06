import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  baseOpenGraph,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Each page sets its own canonical URL, openGraph and structured data. Nothing page-specific
// belongs here, because every page (including /thank-you and 404s) inherits it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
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
  // Icons come from app/favicon.ico, app/icon.png and app/apple-icon.png (built from the
  // logo in public/images/logo), which Next.js links automatically.
  openGraph: {
    ...baseOpenGraph,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  // Title, description and image come from each page's openGraph.
  twitter: {
    card: "summary_large_image",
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
      </body>
    </html>
  );
}