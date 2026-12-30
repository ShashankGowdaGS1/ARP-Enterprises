import type { Metadata, Viewport } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import { Suspense } from "react";
import { RouteScrollManager } from "@/components/layout/RouteScrollManager";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PwaManager } from "@/components/pwa/PwaManager";
import { JsonLd } from "@/components/seo/JsonLd";
import { ARP_BRAND } from "@/lib/brand";
import {
  buildSiteIdentityJsonLd,
  DEFAULT_OG_IMAGE,
  DEFAULT_SOCIAL_DESCRIPTION,
  DEFAULT_SOCIAL_TITLE,
  getGoogleSiteVerification,
  getMetadataBaseUrl,
  isIndexableDeployment,
} from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A2012",
};

const metadataBaseUrl = getMetadataBaseUrl();
const googleVerification = getGoogleSiteVerification();

export const metadata: Metadata = {
  metadataBase: new URL(metadataBaseUrl),
  title: {
    default: DEFAULT_SOCIAL_TITLE,
    template: `%s | ${ARP_BRAND.wordmark}`,
  },
  description: DEFAULT_SOCIAL_DESCRIPTION,
  applicationName: ARP_BRAND.wordmark,
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: ARP_BRAND.wordmark,
    statusBarStyle: "black-translucent",
  },
  robots: {
    index: isIndexableDeployment(),
    follow: true,
  },
  openGraph: {
    type: "website",
    title: DEFAULT_SOCIAL_TITLE,
    description: DEFAULT_SOCIAL_DESCRIPTION,
    url: `${metadataBaseUrl}/`,
    siteName: ARP_BRAND.wordmark,
    locale: "en_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_SOCIAL_TITLE,
    description: DEFAULT_SOCIAL_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <body className="antialiased flex flex-col min-h-dvh">
        <JsonLd data={buildSiteIdentityJsonLd()} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <Suspense fallback={null}>
          <RouteScrollManager />
        </Suspense>
        <PwaManager />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
