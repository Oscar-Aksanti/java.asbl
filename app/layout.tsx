import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.slogan}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.mission,
  keywords: [
    "JAVA",
    "Jeune Amour Vision Actions",
    "ONG",
    "ASBL",
    "Kananga",
    "Kasaï-Central",
    "RDC",
    "développement communautaire",
    "sécurité alimentaire",
  ],
  authors: [{ name: siteConfig.fullName }],
  icons: {
    icon: "/images/logo/java-logo.png",
    shortcut: "/images/logo/java-logo.png",
    apple: "/images/logo/java-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.slogan}`,
    description: siteConfig.mission,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/gallery/home-1.jpg",
        width: 1200,
        height: 630,
        alt: "Activités de terrain de JAVA au Kasaï-Central",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.slogan}`,
    description: siteConfig.mission,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: siteConfig.fullName,
    alternateName: "JAVA",
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo/java-logo.png`,
    description: siteConfig.mission,
    slogan: siteConfig.slogan,
    foundingDate: "2018-11-09",
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: [siteConfig.facebook],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.province,
      addressCountry: "CD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.lat,
      longitude: siteConfig.address.lng,
    },
  };

  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
