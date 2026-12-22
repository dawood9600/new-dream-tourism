import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dunedesertsafari.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "New Dream Tourism LLC | Luxury Dubai Desert Safari & Dune Buggy Tours",
    template: "%s | New Dream Tourism LLC",
  },
  description:
    "Book private VIP desert safaris, Lahbab red dune bashing, overnight glamping, Can-Am dune buggies, and quad biking directly in Dubai. Free hotel pickup & pay on arrival.",
  keywords: [
    "Dubai desert safari",
    "luxury desert safari Dubai",
    "Lahbab red dunes",
    "dune buggy Dubai",
    "quad biking Dubai",
    "overnight desert safari",
    "private VIP desert safari",
    "New Dream Tourism LLC",
  ],
  alternates: {
    canonical: "https://dunedesertsafari.com",
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://dunedesertsafari.com",
    siteName: "New Dream Tourism LLC",
    title: "New Dream Tourism LLC | Luxury Dubai Desert Safari & Dune Buggy Tours",
    description:
      "Direct desert safari operator in Dubai offering Morning, Evening, Overnight, Private VIP safaris, Can-Am buggies, and quad biking with free hotel pickup.",
    images: [
      {
        url: "/images/hero-desert.jpg",
        width: 1200,
        height: 675,
        alt: "New Dream Tourism LLC luxury desert safari in the red dunes of Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Dream Tourism LLC | Luxury Dubai Desert Safari",
    description:
      "Book red dune safaris, private VIP dinners, Can-Am dune buggies & quad bikes directly in Dubai.",
    images: ["/images/hero-desert.jpg"],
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
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-sand-50 font-sans text-charcoal antialiased">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
