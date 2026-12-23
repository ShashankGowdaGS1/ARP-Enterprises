"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  CONTACT_CTA,
  PRIMARY_NAV_ITEMS,
  PROPERTIES_DROPDOWN_ITEMS,
} from "@/data/navigation";
import { cn } from "@/lib/cn";
import styles from "./Navbar.module.css";

interface MobileNavDrawerProps {
  id: string;
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileNavDrawer({
  id,
  isOpen,
  pathname,
  onClose,
}: MobileNavDrawerProps) {
  const isPropertiesRoute =
    pathname === "/properties" ||
    pathname.startsWith("/properties/") ||
    pathname === "/sell-property";

  const [toggledOpen, setToggledOpen] = useState<boolean | null>(null);
  const isPropertiesOpen = toggledOpen ?? isPropertiesRoute;
  const subMenuId = useId();

  function isItemActive(href: string, matchPrefixes?: string[]) {
    if (pathname === href) return true;
    return Boolean(
      matchPrefixes?.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      ),
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(styles.backdrop, isOpen && styles.backdropOpen)}
      />

      <aside
        id={id}
        data-surface="forest"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        className={cn(styles.drawer, isOpen && styles.drawerOpen)}
      >
        <div className={styles.drawerInner}>
          <nav aria-label="Primary mobile navigation">
            <ul className={styles.drawerList}>
              <li className={styles.drawerRow}>
                <button
                  type="button"
                  aria-expanded={isPropertiesOpen}
                  aria-controls={subMenuId}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setToggledOpen(!isPropertiesOpen)}
                  className={cn(
                    styles.drawerAccordionTrigger,
                    isPropertiesRoute && styles.drawerLinkActive,
                  )}
                >
                  <span>Properties</span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className={cn(
                      styles.chevron,
                      isPropertiesOpen && styles.chevronOpen,
                    )}
                  >
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div
                  id={subMenuId}
                  aria-hidden={!isPropertiesOpen}
                  className={cn(
                    styles.accordionWrap,
                    isPropertiesOpen && styles.accordionWrapOpen,
                  )}
                >
                  <div className={styles.accordionInner}>
                    <ul className={styles.drawerSubList}>
                      {PROPERTIES_DROPDOWN_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              tabIndex={isOpen && isPropertiesOpen ? 0 : -1}
                              aria-current={isActive ? "page" : undefined}
                              onClick={onClose}
                              className={cn(
                                styles.drawerSubLink,
                                isActive && styles.drawerSubLinkActive,
                              )}
                            >
                              {item.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </li>

              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isItemActive(item.href, item.matchPrefixes);
                return (
                  <li key={item.href} className={styles.drawerRow}>
                    <Link
                      href={item.href}
                      tabIndex={isOpen ? 0 : -1}
                      aria-current={active ? "page" : undefined}
                      onClick={onClose}
                      className={cn(
                        styles.drawerLink,
                        active && styles.drawerLinkActive,
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.drawerFooter}>
            <Link
              href={CONTACT_CTA.href}
              tabIndex={isOpen ? 0 : -1}
              aria-current={pathname === CONTACT_CTA.href ? "page" : undefined}
              onClick={onClose}
              className={styles.drawerPrimaryCta}
            >
              {CONTACT_CTA.label}
            </Link>
            <Link
              href="/sell-property"
              tabIndex={isOpen ? 0 : -1}
              aria-current={pathname === "/sell-property" ? "page" : undefined}
              onClick={onClose}
              className={styles.drawerSecondaryLink}
            >
              Sell Your Property
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
