"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CONTACT_CTA, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/cn";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { PropertiesDropdown } from "./PropertiesDropdown";
import styles from "./Navbar.module.css";

interface NavbarClientProps {
  brand: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])';

export function NavbarClient({ brand }: NavbarClientProps) {
  const pathname = usePathname() ?? "/";
  const [isScrolled, setIsScrolled] = useState(false);
  // Store the pathname the drawer was opened on so route changes close it without setState in useEffect.
  const [drawerOpenForPath, setDrawerOpenForPath] = useState<string | null>(
    null,
  );
  const isDrawerOpen = drawerOpenForPath === pathname;

  const shellRef = useRef<HTMLDivElement>(null);
  const brandWrapRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerId = useId();

  const closeDrawer = useCallback((restoreFocus = false) => {
    setDrawerOpenForPath(null);
    if (restoreFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  }, []);

  // Track subtle scroll separation without heavy scroll animations
  useEffect(() => {
    function updateScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  // Close drawer if viewport expands to desktop breakpoint
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setDrawerOpenForPath(null);
      }
    }
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  // Close drawer if brand link is clicked while already on the active route
  useEffect(() => {
    if (!isDrawerOpen) return;
    const brandLink = brandWrapRef.current?.querySelector("a");
    if (!brandLink) return;

    function handleBrandClick() {
      setDrawerOpenForPath(null);
    }

    brandLink.addEventListener("click", handleBrandClick);
    return () => brandLink.removeEventListener("click", handleBrandClick);
  }, [isDrawerOpen]);

  // Prevent background scrolling and handle Escape + focus trap while drawer is open
  useEffect(() => {
    if (!isDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      if (event.key !== "Tab" || !shellRef.current) return;

      const focusables = Array.from(
        shellRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (el) =>
          el.getClientRects().length > 0 &&
          window.getComputedStyle(el).visibility !== "hidden",
      );

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  function isActiveRoute(href: string, matchPrefixes?: readonly string[]) {
    if (pathname === href) return true;
    return Boolean(
      matchPrefixes?.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      ),
    );
  }

  return (
    <div ref={shellRef} className={styles.stickyShell}>
      <header
        data-surface="forest"
        className={cn(
          styles.header,
          isScrolled && !isDrawerOpen && styles.headerScrolled,
          isDrawerOpen && styles.headerDrawerOpen,
        )}
      >
        <div className={styles.inner}>
          <div ref={brandWrapRef}>{brand}</div>

          <nav aria-label="Primary navigation" className={styles.desktopNav}>
            <ul className={styles.navList}>
              <PropertiesDropdown pathname={pathname} />

              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isActiveRoute(item.href, item.matchPrefixes);
                return (
                  <li key={item.href} className={styles.navItem}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        styles.navLink,
                        active && styles.navLinkActive,
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.desktopCtaWrap}>
            <Link
              href={CONTACT_CTA.href}
              aria-current={pathname === CONTACT_CTA.href ? "page" : undefined}
              className={cn(
                styles.ctaButton,
                pathname === CONTACT_CTA.href && styles.ctaButtonActive,
              )}
            >
              {CONTACT_CTA.label}
            </Link>
          </div>

          <div className={styles.mobileActions}>
            <Link
              href={CONTACT_CTA.href}
              onClick={() => isDrawerOpen && closeDrawer(false)}
              aria-current={pathname === CONTACT_CTA.href ? "page" : undefined}
              className={styles.mobileCompactCta}
            >
              {CONTACT_CTA.label}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isDrawerOpen}
              aria-controls={drawerId}
              aria-label={
                isDrawerOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() =>
                setDrawerOpenForPath((prev) =>
                  prev === pathname ? null : pathname,
                )
              }
              className={styles.menuButton}
            >
              <span className={styles.menuIcon} aria-hidden="true">
                <span className={cn(styles.menuLine, styles.menuLineTop)} />
                <span className={cn(styles.menuLine, styles.menuLineMid)} />
                <span className={cn(styles.menuLine, styles.menuLineBot)} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        id={drawerId}
        isOpen={isDrawerOpen}
        pathname={pathname}
        onClose={() => closeDrawer(false)}
      />
    </div>
  );
}
