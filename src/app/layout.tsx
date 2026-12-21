import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { BRAND } from "@/data/brand";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

const SITE_DESCRIPTION =
  "Learn · Create · Celebrate. Invytra unites personalized 1:1 tutoring (Invytra Learning), custom software and websites (Invytra Projects), interactive digital event experiences (Invytra Events), and standalone web products.";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: "INVYTRA — Build a Brighter Tomorrow",
    template: "%s | INVYTRA",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: BRAND.domain,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BRAND.domain,
    siteName: "INVYTRA",
    title: "INVYTRA — Build a Brighter Tomorrow",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "INVYTRA — Build a Brighter Tomorrow",
    description: SITE_DESCRIPTION,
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    url: BRAND.domain,
    email: BRAND.email,
    telephone: "+918606159002",
    sameAs: [BRAND.instagramHref],
    slogan: BRAND.tagline,
    description:
      "Digital brand uniting software development (Invytra Projects), personalized online education (Invytra Learning), and digital invitations (Invytra Events).",
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-soft-white text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-soft-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
