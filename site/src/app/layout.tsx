import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import React from "react";
import "./globals.css";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { Preloader } from "@/components/layout/preloader";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { ScrollProgress } from "@/components/layout/scroll-progress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rajeshgandhar.dev"
  ),
  title: {
    default: "Rajesh Gandhar — Full Stack Commerce Engineer",
    template: "%s | Rajesh Gandhar",
  },
  description:
    "Full Stack Commerce Engineer building scalable eCommerce and marketplace platforms. Specializing in product catalog, checkout, order systems, and marketplace architecture.",
  keywords: [
    "Full Stack Commerce Engineer",
    "eCommerce Engineer",
    "Marketplace Engineer",
    "React Developer",
    "Node.js Developer",
    "Commerce Platform Engineer",
    "Full Stack Developer India",
  ],
  authors: [{ name: "Rajesh Gandhar", url: "https://rajeshgandhar.dev" }],
  creator: "Rajesh Gandhar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://rajeshgandhar.dev",
    siteName: "Rajesh Gandhar",
    title: "Rajesh Gandhar — Full Stack Commerce Engineer",
    description:
      "Building scalable eCommerce and marketplace platforms. Real-world product engineering.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Rajesh Gandhar — Full Stack Commerce Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajesh Gandhar — Full Stack Commerce Engineer",
    description: "Building scalable eCommerce and marketplace platforms.",
    creator: "@rajeshgandhar38",
    images: ["/opengraph-image"],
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

export const viewport: Viewport = {
  themeColor: "#080b0f",
  width: "device-width",
  initialScale: 1,
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rajeshgandhar.dev";

const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rajesh Gandhar",
  url: SITE_URL,
  jobTitle: "Full Stack Commerce Engineer",
  description:
    "Full Stack Commerce Engineer building scalable eCommerce and marketplace platforms. Specializing in product catalog, checkout, order systems, and marketplace architecture.",
  sameAs: [
    "https://github.com/RajeshGandhar",
    "https://www.linkedin.com/in/rajesh-gandhar-405463274/",
    "https://x.com/rajeshgandhar38",
  ],
  knowsAbout: [
    "eCommerce Engineering",
    "Marketplace Systems",
    "Full Stack Development",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Supabase",
    "Razorpay",
  ],
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rajesh Gandhar",
  url: SITE_URL,
  description:
    "Portfolio of Rajesh Gandhar — Full Stack Commerce Engineer building eCommerce and marketplace systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${inter.variable} ${jetbrainsMono.variable} ${syne.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="min-h-full bg-[#080b0f] text-[#f0f4f8] antialiased">
        <Preloader />
        <SmoothScroll />
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
