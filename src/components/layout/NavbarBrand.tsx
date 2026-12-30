import Image from "next/image";
import Link from "next/link";
import { ARP_BRAND, ARP_LOGO } from "@/lib/brand";
import styles from "./Navbar.module.css";

export function NavbarBrand() {
  return (
    <Link
      href="/"
      aria-label={`${ARP_BRAND.name} — Home`}
      className={styles.brandLink}
    >
      <Image
        src={ARP_LOGO.src}
        alt=""
        width={ARP_LOGO.width}
        height={ARP_LOGO.height}
        sizes="80px"
        loading="eager"
        className={styles.brandLogo}
      />
    </Link>
  );
}
