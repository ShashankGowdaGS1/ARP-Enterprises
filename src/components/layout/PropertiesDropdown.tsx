"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { PROPERTIES_DROPDOWN_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/cn";
import styles from "./Navbar.module.css";

interface PropertiesDropdownProps {
  pathname: string;
}

export function PropertiesDropdown({ pathname }: PropertiesDropdownProps) {
  // Store the pathname the menu was opened on so route changes close it without setState in useEffect.
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const isOpen = openForPath === pathname;

  const containerRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const panelId = useId();

  const isPropertiesRoute =
    pathname === "/properties" ||
    pathname.startsWith("/properties/") ||
    pathname === "/sell-property";

  // Close on outside click or Escape
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpenForPath(null);
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPath(null);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function focusLinkAt(index: number) {
    const items = linkRefs.current.filter(Boolean) as HTMLAnchorElement[];
    if (items.length === 0) return;
    const bounded = ((index % items.length) + items.length) % items.length;
    items[bounded]?.focus();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        setOpenForPath(pathname);
        requestAnimationFrame(() => focusLinkAt(0));
      } else {
        focusLinkAt(0);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        setOpenForPath(pathname);
        requestAnimationFrame(() =>
          focusLinkAt(PROPERTIES_DROPDOWN_ITEMS.length - 1),
        );
      } else {
        focusLinkAt(PROPERTIES_DROPDOWN_ITEMS.length - 1);
      }
    }
  }

  function handlePanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const activeIndex = linkRefs.current.findIndex(
      (el) => el === document.activeElement,
    );

    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusLinkAt(activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusLinkAt(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusLinkAt(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusLinkAt(PROPERTIES_DROPDOWN_ITEMS.length - 1);
    }
  }

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    if (!containerRef.current?.contains(event.relatedTarget as Node | null)) {
      setOpenForPath(null);
    }
  }

  return (
    <li
      ref={containerRef}
      className={styles.navItem}
      onBlur={handleBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        data-open={isOpen}
        onClick={() =>
          setOpenForPath((prev) => (prev === pathname ? null : pathname))
        }
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          styles.navLink,
          isPropertiesRoute && styles.navLinkActive,
        )}
      >
        <span>Properties</span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={cn(styles.chevron, isOpen && styles.chevronOpen)}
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
        id={panelId}
        aria-hidden={!isOpen}
        onKeyDown={handlePanelKeyDown}
        className={cn(
          styles.dropdownPanel,
          isOpen && styles.dropdownPanelOpen,
        )}
      >
        <ul className={styles.dropdownList}>
          {PROPERTIES_DROPDOWN_ITEMS.map((item, index) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                {item.separated && (
                  <div className={styles.dropdownSeparator} aria-hidden="true" />
                )}
                <Link
                  ref={(el) => {
                    linkRefs.current[index] = el;
                  }}
                  href={item.href}
                  tabIndex={isOpen ? 0 : -1}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenForPath(null)}
                  className={cn(
                    styles.dropdownLink,
                    item.separated && styles.dropdownLinkHighlight,
                    isActive && styles.dropdownLinkActive,
                  )}
                >
                  <span>{item.label}</span>
                  {item.separated && (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className={styles.dropdownArrow}
                    >
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
