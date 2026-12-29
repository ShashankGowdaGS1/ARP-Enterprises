"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import {
  APPROVED_LOCATIONS,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPE_OPTIONS,
} from "@/data/properties";
import {
  AREA_UNIT_LABELS,
  buildPropertyHref,
  PRICE_BASIS_LABELS,
  SORT_OPTION_LABELS,
  type InventoryCapabilities,
  type PropertyQueryState,
  type PropertySortOption,
} from "@/lib/properties";
import type {
  PropertyAreaUnit,
  PropertyCategoryGroup,
  PropertyPriceBasis,
} from "@/types/property";
import styles from "./PropertiesListing.module.css";

interface PropertyFilterControlsProps {
  basePath: string;
  queryState: PropertyQueryState;
  lockedCategory?: PropertyCategoryGroup;
  capabilities: InventoryCapabilities;
  priceSortEnabled: boolean;
  totalCount: number;
  pageStart: number;
  pageEnd: number;
  activeFilterCount: number;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function PropertyFilterControls({
  basePath,
  queryState,
  lockedCategory,
  capabilities,
  priceSortEnabled,
  totalCount,
  pageStart,
  pageEnd,
  activeFilterCount,
}: PropertyFilterControlsProps) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Draft values synced when opening the drawer or applying inline
  const [draftCategory, setDraftCategory] = useState<string>(
    queryState.category,
  );
  const [draftType, setDraftType] = useState<string>(queryState.type);
  const [draftLocation, setDraftLocation] = useState<string>(
    queryState.location,
  );
  const [draftPriceBasis, setDraftPriceBasis] = useState<string>(
    queryState.priceBasis,
  );
  const [draftMinPrice, setDraftMinPrice] = useState<string>(
    queryState.minPrice !== null ? String(queryState.minPrice) : "",
  );
  const [draftMaxPrice, setDraftMaxPrice] = useState<string>(
    queryState.maxPrice !== null ? String(queryState.maxPrice) : "",
  );
  const [draftAreaUnit, setDraftAreaUnit] = useState<string>(
    queryState.areaUnit,
  );
  const [draftMinArea, setDraftMinArea] = useState<string>(
    queryState.minArea !== null ? String(queryState.minArea) : "",
  );
  const [draftMaxArea, setDraftMaxArea] = useState<string>(
    queryState.maxArea !== null ? String(queryState.maxArea) : "",
  );

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const sortId = useId();
  const drawerTitleId = useId();
  const inlineBasisId = useId();
  const inlineMinPriceId = useId();
  const inlineMaxPriceId = useId();
  const inlineAreaUnitId = useId();
  const inlineMinAreaId = useId();
  const inlineMaxAreaId = useId();

  const hasBudgetFilter = capabilities.comparablePriceBases.length > 0;
  const hasAreaFilter = capabilities.availableAreaUnits.length > 0;
  const showDesktopExtraFilters = hasBudgetFilter || hasAreaFilter;

  function syncDraftsFromProps() {
    setDraftCategory(queryState.category);
    setDraftType(queryState.type);
    setDraftLocation(queryState.location);
    setDraftPriceBasis(queryState.priceBasis);
    setDraftMinPrice(
      queryState.minPrice !== null ? String(queryState.minPrice) : "",
    );
    setDraftMaxPrice(
      queryState.maxPrice !== null ? String(queryState.maxPrice) : "",
    );
    setDraftAreaUnit(queryState.areaUnit);
    setDraftMinArea(
      queryState.minArea !== null ? String(queryState.minArea) : "",
    );
    setDraftMaxArea(
      queryState.maxArea !== null ? String(queryState.maxArea) : "",
    );
  }

  function openDrawer() {
    syncDraftsFromProps();
    setDrawerOpen(true);
  }

  function closeDrawer() {
    setDrawerOpen(false);
    triggerRef.current?.focus();
  }

  // Lock background scroll, manage focus trap & Escape for mobile filter drawer
  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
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
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  function handleSortChange(nextSort: PropertySortOption) {
    const href = buildPropertyHref(
      basePath,
      queryState,
      { sort: nextSort, page: "1" },
      { omitCategory: Boolean(lockedCategory) },
    );
    router.push(href, { scroll: false });
  }

  function applyFilters(fromDrawer: boolean) {
    const overrides: Partial<Record<keyof PropertyQueryState, string>> = {
      page: "1",
    };

    if (fromDrawer) {
      if (!lockedCategory) overrides.category = draftCategory;
      overrides.type = draftType;
      overrides.location = draftLocation;
    }

    if (hasBudgetFilter) {
      overrides.priceBasis = draftPriceBasis;
      overrides.minPrice = draftPriceBasis ? draftMinPrice.trim() : "";
      overrides.maxPrice = draftPriceBasis ? draftMaxPrice.trim() : "";
    }

    if (hasAreaFilter) {
      overrides.areaUnit = draftAreaUnit;
      overrides.minArea = draftAreaUnit ? draftMinArea.trim() : "";
      overrides.maxArea = draftAreaUnit ? draftMaxArea.trim() : "";
    }

    const href = buildPropertyHref(basePath, queryState, overrides, {
      omitCategory: Boolean(lockedCategory),
    });

    if (fromDrawer) setDrawerOpen(false);
    router.push(href, { scroll: false });
  }

  function resetAllFilters(closeAfter: boolean) {
    if (closeAfter) setDrawerOpen(false);
    router.push(basePath, { scroll: false });
  }

  const availableTypeOptions = lockedCategory
    ? PROPERTY_TYPE_OPTIONS.filter((opt) => opt.category === lockedCategory)
    : PROPERTY_TYPE_OPTIONS;

  const resultLabel =
    capabilities.totalPublished === 0
      ? "0 published properties"
      : totalCount === 0
        ? "0 matching properties"
        : totalCount === 1
          ? "1 property"
          : `${totalCount} properties`;

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <p className={styles.resultCount} aria-live="polite">
            {resultLabel}
            {totalCount > 0 && pageEnd > 0 && pageEnd < totalCount && (
              <span className={styles.resultHint}>
                {" "}
                — showing {pageStart}–{pageEnd}
              </span>
            )}
          </p>
        </div>

        <div className={styles.toolbarControls}>
          <button
            ref={triggerRef}
            type="button"
            onClick={openDrawer}
            aria-expanded={drawerOpen}
            aria-haspopup="dialog"
            className={styles.filterToggleButton}
          >
            <svg
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              width={16}
              height={16}
            >
              <path
                d="M2.5 4.5h13M5 9h8M7.5 13.5h3"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className={styles.filterBadge}>{activeFilterCount}</span>
            )}
          </button>

          {capabilities.totalPublished >= 2 && (
            <div className={styles.sortGroup}>
              <label htmlFor={sortId} className={styles.sortLabel}>
                Sort
              </label>
              <div className={styles.sortSelectWrap}>
                <select
                  id={sortId}
                  value={priceSortEnabled ? queryState.sort : "newest"}
                  onChange={(event) =>
                    handleSortChange(event.target.value as PropertySortOption)
                  }
                  className={styles.sortSelect}
                >
                  <option value="newest">{SORT_OPTION_LABELS.newest}</option>
                  {priceSortEnabled && (
                    <>
                      <option value="price-asc">
                        {SORT_OPTION_LABELS["price-asc"]}
                      </option>
                      <option value="price-desc">
                        {SORT_OPTION_LABELS["price-desc"]}
                      </option>
                    </>
                  )}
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
          )}
        </div>
      </div>

      {/* Desktop collapsible advanced filters: keeps results high on page */}
      {showDesktopExtraFilters && (
        <details
          className="hidden lg:block mt-4 rounded-[12px] border border-border bg-surface-soft px-4 py-2.5"
          open={Boolean(
            queryState.priceBasis ||
              queryState.minPrice !== null ||
              queryState.maxPrice !== null ||
              queryState.areaUnit ||
              queryState.minArea !== null ||
              queryState.maxArea !== null,
          )}
        >
          <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between text-sm font-semibold text-forest">
            <span>
              Advanced filters (price basis, range &amp; land area)
            </span>
            <span aria-hidden="true" className="text-gold-text">
              ▾
            </span>
          </summary>
          <form
            className={`${styles.desktopFilters} !mt-2 !rounded-none !border-0 !border-t !border-border !bg-transparent !px-0 !pb-1 !pt-4`}
            aria-label="Additional property filters"
            onSubmit={(event) => {
              event.preventDefault();
              applyFilters(false);
            }}
          >
          {hasBudgetFilter && (
            <>
              <div className={styles.filterField}>
                <label
                  htmlFor={inlineBasisId}
                  className={styles.filterFieldLabel}
                >
                  Price basis
                </label>
                <div className={styles.sortSelectWrap}>
                  <select
                    id={inlineBasisId}
                    value={draftPriceBasis}
                    onChange={(event) =>
                      setDraftPriceBasis(
                        event.target.value as
                          | Exclude<PropertyPriceBasis, "on-request">
                          | "",
                      )
                    }
                    className={styles.filterSelect}
                  >
                    <option value="">Any basis</option>
                    {capabilities.comparablePriceBases.map((basis) => (
                      <option key={basis} value={basis}>
                        {PRICE_BASIS_LABELS[basis]}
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

              {draftPriceBasis && (
                <div className={styles.filterField}>
                  <span className={styles.filterFieldLabel}>Budget (INR)</span>
                  <div className={styles.filterRangePair}>
                    <input
                      id={inlineMinPriceId}
                      type="number"
                      min="0"
                      inputMode="numeric"
                      aria-label="Minimum price in INR"
                      placeholder="Min"
                      value={draftMinPrice}
                      onChange={(event) => setDraftMinPrice(event.target.value)}
                      className={`${styles.filterControl} ${styles.filterRangeInput}`}
                    />
                    <span className={styles.filterRangeSep}>to</span>
                    <input
                      id={inlineMaxPriceId}
                      type="number"
                      min="0"
                      inputMode="numeric"
                      aria-label="Maximum price in INR"
                      placeholder="Max"
                      value={draftMaxPrice}
                      onChange={(event) => setDraftMaxPrice(event.target.value)}
                      className={`${styles.filterControl} ${styles.filterRangeInput}`}
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {hasAreaFilter && (
            <>
              <div className={styles.filterField}>
                <label
                  htmlFor={inlineAreaUnitId}
                  className={styles.filterFieldLabel}
                >
                  Extent unit
                </label>
                <div className={styles.sortSelectWrap}>
                  <select
                    id={inlineAreaUnitId}
                    value={draftAreaUnit}
                    onChange={(event) =>
                      setDraftAreaUnit(
                        event.target.value as PropertyAreaUnit | "",
                      )
                    }
                    className={styles.filterSelect}
                  >
                    <option value="">Any unit</option>
                    {capabilities.availableAreaUnits.map((unit) => (
                      <option key={unit} value={unit}>
                        {AREA_UNIT_LABELS[unit]}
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

              {draftAreaUnit && (
                <div className={styles.filterField}>
                  <span className={styles.filterFieldLabel}>
                    Extent ({AREA_UNIT_LABELS[draftAreaUnit as PropertyAreaUnit]})
                  </span>
                  <div className={styles.filterRangePair}>
                    <input
                      id={inlineMinAreaId}
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      aria-label="Minimum extent"
                      placeholder="Min"
                      value={draftMinArea}
                      onChange={(event) => setDraftMinArea(event.target.value)}
                      className={`${styles.filterControl} ${styles.filterRangeInput}`}
                    />
                    <span className={styles.filterRangeSep}>to</span>
                    <input
                      id={inlineMaxAreaId}
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      aria-label="Maximum extent"
                      placeholder="Max"
                      value={draftMaxArea}
                      onChange={(event) => setDraftMaxArea(event.target.value)}
                      className={`${styles.filterControl} ${styles.filterRangeInput}`}
                    />
                  </div>
                </div>
              )}
            </>
          )}

          <div className={styles.filterActionsInline}>
            <button
              type="button"
              onClick={() => resetAllFilters(false)}
              className={styles.resetButton}
            >
              Reset
            </button>
            <button type="submit" className={styles.applyButton}>
              Apply Filters
            </button>
          </div>
          </form>
        </details>
      )}

      {/* Mobile / tablet accessible filter drawer */}
      {drawerOpen && (
        <div
          className={styles.drawerBackdrop}
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDrawer();
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={drawerTitleId}
            className={styles.drawerPanel}
          >
            <div className={styles.drawerHeader}>
              <h2 id={drawerTitleId} className={styles.drawerTitle}>
                Filters
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close filters"
                onClick={closeDrawer}
                className={styles.drawerCloseButton}
              >
                <svg
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  width={18}
                  height={18}
                >
                  <path
                    d="M4.5 4.5l9 9M13.5 4.5l-9 9"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <form
              id="mobile-property-filters"
              className={styles.drawerBody}
              onSubmit={(event) => {
                event.preventDefault();
                applyFilters(true);
              }}
            >
              {!lockedCategory && (
                <div className={styles.filterField}>
                  <label
                    htmlFor="drawer-category"
                    className={styles.filterFieldLabel}
                  >
                    Category
                  </label>
                  <div className={styles.sortSelectWrap}>
                    <select
                      id="drawer-category"
                      value={draftCategory}
                      onChange={(event) => setDraftCategory(event.target.value)}
                      className={`${styles.filterSelect} w-full`}
                    >
                      <option value="">All categories</option>
                      {PROPERTY_CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {cat.label}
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
              )}

              <div className={styles.filterField}>
                <label
                  htmlFor="drawer-type"
                  className={styles.filterFieldLabel}
                >
                  Property type
                </label>
                <div className={styles.sortSelectWrap}>
                  <select
                    id="drawer-type"
                    value={draftType}
                    onChange={(event) => setDraftType(event.target.value)}
                    className={`${styles.filterSelect} w-full`}
                  >
                    <option value="">All property types</option>
                    {availableTypeOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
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

              <div className={styles.filterField}>
                <label
                  htmlFor="drawer-location"
                  className={styles.filterFieldLabel}
                >
                  Location
                </label>
                <div className={styles.sortSelectWrap}>
                  <select
                    id="drawer-location"
                    value={draftLocation}
                    onChange={(event) => setDraftLocation(event.target.value)}
                    className={`${styles.filterSelect} w-full`}
                  >
                    <option value="">All locations</option>
                    {APPROVED_LOCATIONS.map((loc) => (
                      <option key={loc.value} value={loc.value}>
                        {loc.label}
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

              {hasBudgetFilter && (
                <div className={styles.filterField}>
                  <label
                    htmlFor="drawer-price-basis"
                    className={styles.filterFieldLabel}
                  >
                    Price basis
                  </label>
                  <div className={styles.sortSelectWrap}>
                    <select
                      id="drawer-price-basis"
                      value={draftPriceBasis}
                      onChange={(event) =>
                        setDraftPriceBasis(event.target.value)
                      }
                      className={`${styles.filterSelect} w-full`}
                    >
                      <option value="">Any basis</option>
                      {capabilities.comparablePriceBases.map((basis) => (
                        <option key={basis} value={basis}>
                          {PRICE_BASIS_LABELS[basis]}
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

                  {draftPriceBasis && (
                    <div className={`${styles.filterRangePair} mt-2`}>
                      <input
                        type="number"
                        min="0"
                        inputMode="numeric"
                        aria-label="Minimum price in INR"
                        placeholder="Min INR"
                        value={draftMinPrice}
                        onChange={(event) =>
                          setDraftMinPrice(event.target.value)
                        }
                        className={`${styles.filterControl} flex-1 min-w-0`}
                      />
                      <span className={styles.filterRangeSep}>to</span>
                      <input
                        type="number"
                        min="0"
                        inputMode="numeric"
                        aria-label="Maximum price in INR"
                        placeholder="Max INR"
                        value={draftMaxPrice}
                        onChange={(event) =>
                          setDraftMaxPrice(event.target.value)
                        }
                        className={`${styles.filterControl} flex-1 min-w-0`}
                      />
                    </div>
                  )}
                </div>
              )}

              {hasAreaFilter && (
                <div className={styles.filterField}>
                  <label
                    htmlFor="drawer-area-unit"
                    className={styles.filterFieldLabel}
                  >
                    Extent unit
                  </label>
                  <div className={styles.sortSelectWrap}>
                    <select
                      id="drawer-area-unit"
                      value={draftAreaUnit}
                      onChange={(event) => setDraftAreaUnit(event.target.value)}
                      className={`${styles.filterSelect} w-full`}
                    >
                      <option value="">Any unit</option>
                      {capabilities.availableAreaUnits.map((unit) => (
                        <option key={unit} value={unit}>
                          {AREA_UNIT_LABELS[unit]}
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

                  {draftAreaUnit && (
                    <div className={`${styles.filterRangePair} mt-2`}>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        aria-label="Minimum extent"
                        placeholder="Min"
                        value={draftMinArea}
                        onChange={(event) =>
                          setDraftMinArea(event.target.value)
                        }
                        className={`${styles.filterControl} flex-1 min-w-0`}
                      />
                      <span className={styles.filterRangeSep}>to</span>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        inputMode="decimal"
                        aria-label="Maximum extent"
                        placeholder="Max"
                        value={draftMaxArea}
                        onChange={(event) =>
                          setDraftMaxArea(event.target.value)
                        }
                        className={`${styles.filterControl} flex-1 min-w-0`}
                      />
                    </div>
                  )}
                </div>
              )}
            </form>

            <div className={styles.drawerFooter}>
              <button
                type="button"
                onClick={() => resetAllFilters(true)}
                className={styles.resetButton}
              >
                Reset
              </button>
              <button
                type="submit"
                form="mobile-property-filters"
                className={styles.applyButton}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
