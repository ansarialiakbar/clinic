import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { clinicConfig } from "@/config/clinic";
import "./globals.css";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: clinicConfig.colors.primary,
};

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.siteUrl),
  title: clinicConfig.seo.title,
  description: clinicConfig.seo.description,
  keywords: clinicConfig.seo.keywords,
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: clinicConfig.siteUrl,
    siteName: clinicConfig.clinicName,
    title: clinicConfig.seo.title,
    description: clinicConfig.seo.description,
    images: [
      {
        url: clinicConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${clinicConfig.clinicName} — ${clinicConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: clinicConfig.seo.title,
    description: clinicConfig.seo.description,
    images: [clinicConfig.seo.ogImage],
  },
};

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinicConfig.clinicName,
    description: clinicConfig.seo.description,
    url: clinicConfig.siteUrl,
    telephone: clinicConfig.phone,
    email: clinicConfig.email,
    priceRange: clinicConfig.priceRange,
    image: `${clinicConfig.siteUrl}${clinicConfig.seo.ogImage}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinicConfig.address,
      addressLocality: clinicConfig.city,
      addressRegion: clinicConfig.state,
      postalCode: clinicConfig.postalCode,
      addressCountry: clinicConfig.country,
    },
    founder: {
      "@type": "Person",
      name: clinicConfig.doctorName,
      jobTitle: clinicConfig.doctorRole,
    },
    openingHoursSpecification: clinicConfig.workingHours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.days,
      opens: item.hours,
    })),
    sameAs: clinicConfig.socialLinks.map((link) => link.url),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeVars = {
    "--brand-primary": clinicConfig.colors.primary,
    "--brand-primary-dark": clinicConfig.colors.primaryDark,
    "--brand-primary-soft": clinicConfig.colors.primarySoft,
    "--brand-secondary": clinicConfig.colors.secondary,
    "--brand-secondary-soft": clinicConfig.colors.secondarySoft,
    "--brand-accent": clinicConfig.colors.accent,
  } as CSSProperties;

  const jsonLd = buildJsonLd();

  return (
    <html
      lang="en"
      style={themeVars}
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-slate-900"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
