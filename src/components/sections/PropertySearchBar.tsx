"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import {
  APPROVED_LOCATIONS,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPE_OPTIONS,
} from "@/data/properties";
import { cn } from "@/lib/cn";
import type { PropertyCategoryGroup } from "@/types/property";
import styles from "./PropertyDiscoverySection.module.css";

const GROUPED_PROPERTY_TYPES = PROPERTY_CATEGORIES.map((category) => ({
  category: category.slug,
  label: category.label,
  options: PROPERTY_TYPE_OPTIONS.filter((opt) => opt.category === category.slug),
}));

export interface PropertySearchBarProps {
  initialKeyword?: string;
  initialType?: string;
  initialLocation?: string;
  lockedCategory?: PropertyCategoryGroup;
  targetPath?: string;
  extraParams?: Record<string, string>;
  compact?: boolean;
}

export function PropertySearchBar({
  initialKeyword = "",
  initialType = "",
  initialLocation = "",
  lockedCategory,
  targetPath = "/properties",
  extraParams,
  compact = false,
}: PropertySearchBarProps = {}) {
  const router = useRouter();
  const [keyword, setKeyword] = useState(initialKeyword);
  const [propertyType, setPropertyType] = useState(initialType);
  const [location, setLocation] = useState(initialLocation);

  const keywordId = useId();
  const typeId = useId();
  const locationId = useId();

  const visibleGroups = lockedCategory
    ? GROUPED_PROPERTY_TYPES.filter((group) => group.category === lockedCategory)
    : GROUPED_PROPERTY_TYPES;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams();
    if (extraParams) {
      for (const [key, value] of Object.entries(extraParams)) {
        if (value.trim() && key !== "q" && key !== "type" && key !== "location" && key !== "page") {
          params.set(key, value.trim());
        }
      }
    }

    const trimmedKeyword = keyword.trim();
    if (trimmedKeyword) params.set("q", trimmedKeyword);
    if (propertyType) params.set("type", propertyType);
    if (location) params.set("location", location);

    const query = params.toString();
    const isSameRoute = window.location.pathname === targetPath;
    router.push(query ? `${targetPath}?${query}` : targetPath, {
      scroll: !isSameRoute,
    });
  }

  return (
    <form
      action={targetPath}
      method="get"
      role="search"
      aria-label="Search properties"
      onSubmit={handleSubmit}
      className={cn(styles.searchPanel, compact && "!mt-0")}
    >
      <div className={styles.searchGrid}>
        <div className={styles.fieldGroup}>
          <label htmlFor={keywordId} className={styles.fieldLabel}>
            Keyword or property ID
          </label>
          <div className={styles.controlWrap}>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className={styles.leadingIcon}
            >
              <circle
                cx="9"
                cy="9"
                r="5.75"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M13.25 13.25L17 17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              id={keywordId}
              name="q"
              type="search"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Estate, land or property ID"
              autoComplete="off"
              className={styles.textInput}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={typeId} className={styles.fieldLabel}>
            Property type
          </label>
          <div className={styles.controlWrap}>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className={styles.leadingIcon}
            >
              <path
                d="M3.5 16.5h13M5 16.5V8.75L10 4.5l5 4.25v7.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 16.5v-4h3v4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <select
              id={typeId}
              name="type"
              value={propertyType}
              onChange={(event) => setPropertyType(event.target.value)}
              data-has-value={propertyType !== ""}
              className={styles.selectInput}
            >
              <option value="">
                {lockedCategory ? "All types in category" : "All property types"}
              </option>
              {lockedCategory
                ? visibleGroups[0]?.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))
                : visibleGroups.map((group) => (
                    <optgroup key={group.category} label={group.label}>
                      {group.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
            </select>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className={styles.selectChevron}
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor={locationId} className={styles.fieldLabel}>
            Location
          </label>
          <div className={styles.controlWrap}>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className={styles.leadingIcon}
            >
              <path
                d="M10 17s5.5-4.35 5.5-8.5a5.5 5.5 0 1 0-11 0C4.5 12.65 10 17 10 17Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="10"
                cy="8.5"
                r="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <select
              id={locationId}
              name="location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              data-has-value={location !== ""}
              className={styles.selectInput}
            >
              <option value="">All locations</option>
              {APPROVED_LOCATIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className={styles.selectChevron}
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className={styles.submitCell}>
          <button type="submit" className={styles.searchButton}>
            <svg
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              className={styles.searchIcon}
            >
              <circle
                cx="8"
                cy="8"
                r="5.25"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M12 12l3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <span>Search Properties</span>
          </button>
        </div>
      </div>
    </form>
  );
}
