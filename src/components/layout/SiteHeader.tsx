import { Suspense } from "react";
import styles from "./Navbar.module.css";
import { NavbarBrand } from "./NavbarBrand";
import { NavbarClient } from "./NavbarClient";

/**
 * Shared site header.
 * Keeps the brand mark server-rendered while isolating interactive state
 * (scroll elevation, desktop dropdown, mobile drawer) inside NavbarClient.
 * The Suspense boundary allows dynamic routes under cacheComponents to
 * prerender cleanly while usePathname() streams in.
 */
export function SiteHeader() {
  const brand = <NavbarBrand />;

  return (
    <Suspense
      fallback={
        <div className={styles.stickyShell}>
          <header className={styles.header}>
            <div className={styles.inner}>{brand}</div>
          </header>
        </div>
      }
    >
      <NavbarClient brand={brand} />
    </Suspense>
  );
}
