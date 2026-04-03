"use client";

import { useEffect, type ReactNode } from "react";
import { useFinanceStore } from "@/store/useFinanceStore";

export default function FinanceProviders({
  children,
}: {
  children: ReactNode;
}) {
  const theme = useFinanceStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  return <>{children}</>;
}
