"use client";
import * as React from "react";
import { useFilters } from "./hooks/useFilters";
import { useMediaLibrary } from "./hooks/useMediaLibrary";

export type { View } from "./hooks/useFilters";

type DashboardContextValue = ReturnType<typeof useFilters> &
  ReturnType<typeof useMediaLibrary> & {
    privacyBlur: boolean;
    setPrivacyBlur: React.Dispatch<React.SetStateAction<boolean>>;
    showAdd: boolean;
    setShowAdd: React.Dispatch<React.SetStateAction<boolean>>;
    navOpen: boolean;
    setNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
  };

const DashboardContext = React.createContext<DashboardContextValue | null>(null);

export function useDashboard(): DashboardContextValue {
  const ctx = React.useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within a <DashboardProvider>");
  return ctx;
}

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const filters = useFilters();
  const library = useMediaLibrary(filters);
  const [privacyBlur, setPrivacyBlur] = React.useState(false);
  const [showAdd, setShowAdd] = React.useState(false);
  const [navOpen, setNavOpen] = React.useState(false);

  const value: DashboardContextValue = {
    ...filters,
    ...library,
    privacyBlur,
    setPrivacyBlur,
    showAdd,
    setShowAdd,
    navOpen,
    setNavOpen,
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}
