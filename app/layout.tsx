import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "N Trends | Unisex Hair & Style Salon in Chennai",
  description:
    "Haircuts, colour, grooming, skin care and occasion-ready beauty at N Trends, Saveetha Nagar, Chennai. Call or WhatsApp to ask about services and availability.",
  metadataBase: new URL("https://n-trends-saloon-i223.vercel.app"),
  openGraph: {
    title: "N Trends | Unisex Hair & Style Salon",
    description: "Your style, your way. Visit N Trends in Saveetha Nagar, Chennai.",
    images: ["/images/salon-interior.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const salonSchema = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: "N Trends - Unisex Hair & Style Salon",
    telephone: "+91 70711 98198",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Siruvani MBBS Womens Hostel, Saveetha Nagar, Saveetha University, Thandalam - Perambakkam - Thakkolam Road",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "602105",
      addressCountry: "IN",
    },
  };
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(salonSchema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
