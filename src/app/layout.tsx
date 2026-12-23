import type { Metadata, Viewport } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ARP_BRAND } from "@/lib/brand";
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
  themeColor: "#0A2012",
};

export const metadata: Metadata = {
  title: {
    default: ARP_BRAND.name,
    template: `%s | ${ARP_BRAND.name}`,
  },
  description: ARP_BRAND.description,
  applicationName: ARP_BRAND.name,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <body className="antialiased flex flex-col min-h-dvh">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
