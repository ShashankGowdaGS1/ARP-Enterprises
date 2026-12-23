"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { InsightCategorySlug } from "@/types/insight";
import styles from "./Insights.module.css";

interface InsightsSearchBarProps {
  initialQuery: string;
  activeCategory: InsightCategorySlug | "";
}

export function InsightsSearchBar({
  initialQuery,
  activeCategory,
}: InsightsSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    if (activeCategory) params.set("category", activeCategory);
    const qs = params.toString();
    router.push(qs ? `/insights?${qs}` : "/insights", { scroll: false });
  }

  return (
    <form
      action="/insights"
      method="get"
      role="search"
      aria-label="Search insights"
      onSubmit={handleSubmit}
      className={styles.searchForm}
    >
      <label htmlFor="insights-search-input" className="sr-only">
        Search articles
      </label>
      <input
        id="insights-search-input"
        name="q"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search property insights"
        className={styles.searchInput}
      />
      <button type="submit" className={styles.searchSubmit}>
        Search
      </button>
    </form>
  );
}
