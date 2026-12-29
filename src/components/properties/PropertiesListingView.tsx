import Image from "next/image";
import Link from "next/link";
import { PropertySearchBar } from "@/components/sections/PropertySearchBar";
import {
  PROPERTY_CATEGORIES,
  PROPERTY_INVENTORY,
  PROPERTY_TYPE_OPTIONS,
} from "@/data/properties";
import type { PropertyRecord } from "@/types/property";
import { cn } from "@/lib/cn";
import {
  buildPropertyHref,
  buildPropertyQueryString,
  queryProperties,
  type PropertyQueryState,
} from "@/lib/properties";
import type { PropertyCategoryInfo } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";
import { PropertyFilterControls } from "./PropertyFilterControls";
import styles from "./PropertiesListing.module.css";

interface PropertiesListingViewProps {
  heading: string;
  description?: string;
  basePath: string;
  queryState: PropertyQueryState;
  category?: PropertyCategoryInfo;
  /** Optional override strictly for isolated local dev previews. */
  inventory?: readonly PropertyRecord[];
  previewOnly?: boolean;
  detailBasePath?: string;
  homeHref?: string;
  allPropertiesHref?: string;
  categoryBasePath?: string;
  /**
   * When true (private review catalogue mode), listings without confirmed
   * photographs render as compact text-first catalogue items instead of
   * repeating the same illustrative category thumbnail across every card.
   */
  compactNoPhotoCards?: boolean;
}

function getVisiblePages(current: number, total: number): number[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const start = Math.max(1, current - 2);
  const end = Math.min(total, current + 2);
  const pages = new Set<number>([1, total]);
  for (let p = start; p <= end; p++) pages.add(p);
  return Array.from(pages).sort((a, b) => a - b);
}

export function PropertiesListingView({
  heading,
  description,
  basePath,
  queryState,
  category,
  inventory = PROPERTY_INVENTORY,
  previewOnly = false,
  detailBasePath = "/properties",
  homeHref = "/",
  allPropertiesHref = "/properties",
  categoryBasePath = "/properties/category",
  compactNoPhotoCards = false,
}: PropertiesListingViewProps) {
  const lockedCategory = category?.slug;
  const result = queryProperties(
    inventory,
    queryState,
    lockedCategory,
  );
  const categorySubtypes = lockedCategory
    ? PROPERTY_TYPE_OPTIONS.filter((opt) => opt.category === lockedCategory)
    : [];

  const pageStart =
    result.totalCount > 0 ? (result.page - 1) * result.pageSize + 1 : 0;
  const pageEnd =
    result.totalCount > 0
      ? Math.min(result.page * result.pageSize, result.totalCount)
      : 0;

  const extraParams: Record<string, string> = {};
  if (!lockedCategory && queryState.category) {
    extraParams.category = queryState.category;
  }
  if (queryState.sort !== "newest") extraParams.sort = queryState.sort;
  if (queryState.priceBasis) extraParams.priceBasis = queryState.priceBasis;
  if (queryState.minPrice !== null) {
    extraParams.minPrice = String(queryState.minPrice);
  }
  if (queryState.maxPrice !== null) {
    extraParams.maxPrice = String(queryState.maxPrice);
  }
  if (queryState.areaUnit) extraParams.areaUnit = queryState.areaUnit;
  if (queryState.minArea !== null) {
    extraParams.minArea = String(queryState.minArea);
  }
  if (queryState.maxArea !== null) {
    extraParams.maxArea = String(queryState.maxArea);
  }

  const searchBarKey = buildPropertyQueryString(queryState, {
    omitCategory: Boolean(lockedCategory),
  });

  const otherCategories = category
    ? PROPERTY_CATEGORIES.filter((item) => item.slug !== category.slug)
    : PROPERTY_CATEGORIES;

  const visiblePages = getVisiblePages(result.page, result.totalPages);

  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.headerBand} aria-labelledby="properties-heading">
        <div className={styles.inner}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol className={styles.breadcrumbList}>
              <li className={styles.breadcrumbItem}>
                <Link href={homeHref} className={styles.breadcrumbLink}>
                  Home
                </Link>
              </li>
              <li className={styles.breadcrumbSep} aria-hidden="true">
                /
              </li>
              {category ? (
                <>
                  <li className={styles.breadcrumbItem}>
                    <Link
                      href={allPropertiesHref}
                      className={styles.breadcrumbLink}
                    >
                      Properties
                    </Link>
                  </li>
                  <li className={styles.breadcrumbSep} aria-hidden="true">
                    /
                  </li>
                  <li
                    className={styles.breadcrumbCurrent}
                    aria-current="page"
                  >
                    {category.label}
                  </li>
                </>
              ) : (
                <li className={styles.breadcrumbCurrent} aria-current="page">
                  Properties
                </li>
              )}
            </ol>
          </nav>

          <div className={styles.headingRow}>
            <div className="min-w-0">
              <h1 id="properties-heading" className={styles.heading}>
                {heading}
              </h1>
              {description && (
                <p className={styles.headingSubtle}>{description}</p>
              )}
            </div>
            {category && (
              <figure className="hidden sm:flex shrink-0 flex-col items-end gap-1.5 m-0">
                <div className="relative h-20 w-32 overflow-hidden rounded-[12px] border border-border bg-ivory-soft">
                  <Image
                    src={category.image.src}
                    alt={category.image.alt}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-[11px] text-muted">
                  Illustrative image
                </figcaption>
              </figure>
            )}
          </div>

          <div className={styles.searchWrap}>
            <PropertySearchBar
              key={searchBarKey}
              initialKeyword={queryState.q}
              initialType={queryState.type}
              initialLocation={queryState.location}
              lockedCategory={lockedCategory}
              targetPath={basePath}
              extraParams={extraParams}
              compact
            />
          </div>

          <nav
            aria-label="Property categories"
            className={styles.categoryNav}
          >
            <ul className={styles.categoryList}>
              <li>
                <Link
                  href={allPropertiesHref}
                  aria-current={!category ? "page" : undefined}
                  className={cn(
                    styles.categoryLink,
                    !category && styles.categoryLinkActive,
                  )}
                >
                  All Properties
                </Link>
              </li>
              {PROPERTY_CATEGORIES.map((item) => {
                const isActive = category?.slug === item.slug;
                return (
                  <li key={item.slug}>
                    <Link
                      href={`${categoryBasePath}/${item.slug}`}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        styles.categoryLink,
                        isActive && styles.categoryLinkActive,
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          {category && categorySubtypes.length > 0 && (
            <nav
              aria-label={`${category.label} subtypes`}
              className={styles.subtypeNav}
            >
              <ul className={styles.subtypeList}>
                <li>
                  <Link
                    href={`${categoryBasePath}/${category.slug}`}
                    scroll={false}
                    aria-current={!queryState.type ? "true" : undefined}
                    className={cn(
                      styles.subtypeLink,
                      !queryState.type && styles.subtypeLinkActive,
                    )}
                  >
                    All {category.label}
                  </Link>
                </li>
                {categorySubtypes.map((subtype) => {
                  const isActive = queryState.type === subtype.value;
                  return (
                    <li key={subtype.value}>
                      <Link
                        href={buildPropertyHref(
                          `${categoryBasePath}/${category.slug}`,
                          queryState,
                          { type: subtype.value, page: "1" },
                          { omitCategory: true },
                        )}
                        scroll={false}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          styles.subtypeLink,
                          isActive && styles.subtypeLinkActive,
                        )}
                      >
                        {subtype.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      </section>

      <section
        className={styles.resultsSection}
        aria-label="Property search results"
      >
        <div className={styles.inner}>
          <PropertyFilterControls
            basePath={basePath}
            queryState={queryState}
            lockedCategory={lockedCategory}
            capabilities={result.capabilities}
            priceSortEnabled={result.priceSortEnabled}
            totalCount={result.totalCount}
            pageStart={pageStart}
            pageEnd={pageEnd}
            activeFilterCount={result.activeChips.length}
          />

          {result.activeChips.length > 0 && (
            <div
              className={styles.chipsRow}
              role="region"
              aria-label="Active filters"
            >
              {result.activeChips.map((chip) => {
                const removeHref = buildPropertyHref(
                  basePath,
                  queryState,
                  chip.removeParams,
                  { omitCategory: Boolean(lockedCategory) },
                );
                return (
                  <Link
                    key={`${chip.key}-${chip.value}`}
                    href={removeHref}
                    scroll={false}
                    aria-label={`Remove ${chip.label}: ${chip.value}`}
                    className={styles.chip}
                  >
                    <span>
                      <span className={styles.chipLabel}>{chip.label}:</span>{" "}
                      {chip.value}
                    </span>
                    <span className={styles.chipRemoveIcon} aria-hidden="true">
                      <svg
                        viewBox="0 0 14 14"
                        fill="none"
                        width={12}
                        height={12}
                      >
                        <path
                          d="M3.5 3.5l7 7M10.5 3.5l-7 7"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </Link>
                );
              })}

              <Link href={basePath} scroll={false} className={styles.clearAllLink}>
                Clear all filters
              </Link>
            </div>
          )}

          {result.items.length > 0 ? (
            <>
              <ul className={styles.cardGrid}>
                {result.items.map((property) => (
                  <li key={property.id} className={styles.cardItem}>
                    <PropertyCard
                      property={property}
                      previewOnly={previewOnly}
                      detailBasePath={detailBasePath}
                      compactNoPhoto={compactNoPhotoCards}
                    />
                  </li>
                ))}
              </ul>

              {result.totalPages > 1 && (
                <nav aria-label="Pagination" className={styles.pagination}>
                  <ul className={styles.paginationList}>
                    <li>
                      <Link
                        href={buildPropertyHref(
                          basePath,
                          queryState,
                          { page: String(Math.max(1, result.page - 1)) },
                          { omitCategory: Boolean(lockedCategory) },
                        )}
                        aria-disabled={result.page <= 1}
                        className={cn(
                          styles.pageLink,
                          result.page <= 1 && styles.pageLinkDisabled,
                        )}
                      >
                        Previous
                      </Link>
                    </li>

                    {visiblePages.map((pageNum, index) => {
                      const prevPage = visiblePages[index - 1];
                      const showGap = prevPage && pageNum - prevPage > 1;
                      const isCurrent = pageNum === result.page;

                      return (
                        <li
                          key={pageNum}
                          className="inline-flex items-center gap-2"
                        >
                          {showGap && (
                            <span
                              className="px-1 text-muted"
                              aria-hidden="true"
                            >
                              …
                            </span>
                          )}
                          <Link
                            href={buildPropertyHref(
                              basePath,
                              queryState,
                              { page: String(pageNum) },
                              { omitCategory: Boolean(lockedCategory) },
                            )}
                            aria-current={isCurrent ? "page" : undefined}
                            className={cn(
                              styles.pageLink,
                              isCurrent && styles.pageLinkCurrent,
                            )}
                          >
                            {pageNum}
                          </Link>
                        </li>
                      );
                    })}

                    <li>
                      <Link
                        href={buildPropertyHref(
                          basePath,
                          queryState,
                          {
                            page: String(
                              Math.min(result.totalPages, result.page + 1),
                            ),
                          },
                          { omitCategory: Boolean(lockedCategory) },
                        )}
                        aria-disabled={result.page >= result.totalPages}
                        className={cn(
                          styles.pageLink,
                          result.page >= result.totalPages &&
                            styles.pageLinkDisabled,
                        )}
                      >
                        Next
                      </Link>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          ) : result.totalPublished === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyMain}>
                <span className={styles.emptyAccentRule} aria-hidden="true" />
                <h2 className={styles.emptyTitle}>
                  No properties are currently published
                </h2>
                <p className={styles.emptyCopy}>
                  {category
                    ? `Approved ${category.label.toLowerCase()} listings have not been published yet.`
                    : "Approved property listings have not been published yet."}{" "}
                  Share your requirement with ARP Enterprises or return once
                  verified opportunities are added.
                </p>
                <div className={styles.emptyActions}>
                  <Link href="/contact" className={styles.emptyPrimaryCta}>
                    Submit an Enquiry
                  </Link>
                  <Link
                    href="/sell-property"
                    className={styles.emptySecondaryCta}
                  >
                    Sell Your Property
                  </Link>
                  {result.hasActiveFilters && (
                    <Link
                      href={basePath}
                      className={styles.emptySecondaryCta}
                    >
                      Clear filters
                    </Link>
                  )}
                </div>
              </div>

              <div className={styles.emptyCategories}>
                <h3 className={styles.emptyCategoriesTitle}>
                  Explore property categories
                </h3>
                <ul className={styles.emptyCategoryList}>
                  {otherCategories.map((item) => (
                    <li key={item.slug} className={styles.emptyCategoryItem}>
                      <Link
                        href={item.href}
                        className={styles.emptyCategoryLink}
                      >
                        <span>{item.label}</span>
                        <svg
                          viewBox="0 0 18 18"
                          fill="none"
                          aria-hidden="true"
                          width={16}
                          height={16}
                        >
                          <path
                            d="M5 13L13 5M13 5H6.5M13 5V11.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyMain}>
                <span className={styles.emptyAccentRule} aria-hidden="true" />
                <h2 className={styles.emptyTitle}>
                  No properties match your filters
                </h2>
                <p className={styles.emptyCopy}>
                  Try broadening your keyword, location or property type
                  selection, or contact ARP Enterprises if you have a specific
                  requirement.
                </p>
                <div className={styles.emptyActions}>
                  <Link href={basePath} className={styles.emptyPrimaryCta}>
                    Clear all filters
                  </Link>
                  <Link href="/contact" className={styles.emptySecondaryCta}>
                    Contact Us
                  </Link>
                </div>
              </div>

              <div className={styles.emptyCategories}>
                <h3 className={styles.emptyCategoriesTitle}>
                  Browse another category
                </h3>
                <ul className={styles.emptyCategoryList}>
                  {otherCategories.map((item) => (
                    <li key={item.slug} className={styles.emptyCategoryItem}>
                      <Link
                        href={item.href}
                        className={styles.emptyCategoryLink}
                      >
                        <span>{item.label}</span>
                        <svg
                          viewBox="0 0 18 18"
                          fill="none"
                          aria-hidden="true"
                          width={16}
                          height={16}
                        >
                          <path
                            d="M5 13L13 5M13 5H6.5M13 5V11.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {category && categorySubtypes.length > 0 && (
            <nav
              aria-label={`${category.label} subtypes`}
              className={styles.subtypeNav}
            >
              <ul className={styles.subtypeList}>
                <li>
                  <Link
                    href={`${categoryBasePath}/${category.slug}`}
                    scroll={false}
                    aria-current={!queryState.type ? "true" : undefined}
                    className={cn(
                      styles.subtypeLink,
                      !queryState.type && styles.subtypeLinkActive,
                    )}
                  >
                    All {category.label}
                  </Link>
                </li>
                {categorySubtypes.map((subtype) => {
                  const isActive = queryState.type === subtype.value;
                  return (
                    <li key={subtype.value}>
                      <Link
                        href={buildPropertyHref(
                          `${categoryBasePath}/${category.slug}`,
                          queryState,
                          { type: subtype.value, page: "1" },
                          { omitCategory: true },
                        )}
                        scroll={false}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          styles.subtypeLink,
                          isActive && styles.subtypeLinkActive,
                        )}
                      >
                        {subtype.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
