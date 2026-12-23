import type { Metadata, Viewport } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { ARP_BRAND } from "@/lib/brand";
import {
  buildSiteIdentityJsonLd,
  DEFAULT_OG_IMAGE,
  getSiteUrl,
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
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A2012",
};

const siteUrl = getSiteUrl();
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${ARP_BRAND.name} — Real Estate & Property Services in Karnataka`,
    template: `%s | ${ARP_BRAND.name}`,
  },
  description:
    "Real estate, land development, construction, and property management services across Karnataka, including Mudigere and Bengaluru.",
  applicationName: ARP_BRAND.name,
  robots: {
    index: isIndexableDeployment(),
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: ARP_BRAND.name,
    locale: "en_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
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
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <body className="antialiased flex flex-col min-h-dvh">
        <JsonLd data={buildSiteIdentityJsonLd()} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
