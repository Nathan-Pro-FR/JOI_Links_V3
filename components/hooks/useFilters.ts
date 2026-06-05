"use client";
import * as React from "react";
import { useDebounced } from "./useDebounced";

export type View = "all" | "fav" | "recent" | "later";

/** Owns the search/sort/category/rating filter state that drives the query. */
export function useFilters() {
  const [query, setQuery] = React.useState("");
  const debouncedQuery = useDebounced(query, 200);
  const [view, setViewRaw] = React.useState<View>("all");
  const [activeCat, setActiveCat] = React.useState<string>("All");
  const [sortKey, setSortKey] = React.useState<string>("recent");
  const [minRating, setMinRating] = React.useState<number>(0);

  // Selecting "Recently added" also pins the sort.
  const setView = React.useCallback((v: View) => {
    setViewRaw(v);
    if (v === "recent") setSortKey("recent");
  }, []);

  const resetFilters = React.useCallback(() => {
    setMinRating(0);
    setView("all");
    setActiveCat("All");
    setQuery("");
  }, [setView]);

  return {
    query,
    setQuery,
    debouncedQuery,
    view,
    setView,
    activeCat,
    setActiveCat,
    sortKey,
    setSortKey,
    minRating,
    setMinRating,
    resetFilters,
  };
}

export type FiltersApi = ReturnType<typeof useFilters>;
