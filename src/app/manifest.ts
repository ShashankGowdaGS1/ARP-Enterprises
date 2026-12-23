import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ARP Properties",
    short_name: "ARP Properties",
    description:
      "Real estate, land development, construction, and property management across Karnataka.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F8F5EB",
    theme_color: "#0A2012",
    lang: "en-IN",
    categories: ["business", "real estate"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
