"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  Role,
  SortDir,
  SortKey,
  Transaction,
  TransactionType,
} from "@/types/finance";
import { mockTransactions } from "@/lib/mockData";
import { parseISO } from "date-fns";

export type ThemeMode = "light" | "dark";

interface FinanceState {
  transactions: Transaction[];
  role: Role;
  theme: ThemeMode;
  categoryFilter: string;
  typeFilter: "all" | TransactionType;
  search: string;
  sortKey: SortKey;
  sortDir: SortDir;
  toast: { id: number; message: string } | null;
  setRole: (role: Role) => void;
  setTheme: (theme: ThemeMode) => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  resetDemoData: () => void;
  setCategoryFilter: (v: string) => void;
  setTypeFilter: (v: "all" | TransactionType) => void;
  setSearch: (v: string) => void;
  setSort: (key: SortKey, dir: SortDir) => void;
  toggleSortDir: () => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

function matchesFilters(
  t: Transaction,
  categoryFilter: string,
  typeFilter: "all" | TransactionType,
  search: string
): boolean {
  if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
  if (typeFilter !== "all" && t.type !== typeFilter) return false;
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    const blob = `${t.description} ${t.category} ${t.amount}`.toLowerCase();
    if (!blob.includes(q)) return false;
  }
  return true;
}

export function selectFilteredTransactions(state: FinanceState): Transaction[] {
  const list = state.transactions.filter((t) =>
    matchesFilters(t, state.categoryFilter, state.typeFilter, state.search)
  );
  const dir = state.sortDir === "asc" ? 1 : -1;
  return [...list].sort((a, b) => {
    if (state.sortKey === "amount") {
      return (a.amount - b.amount) * dir;
    }
    return (parseISO(a.date).getTime() - parseISO(b.date).getTime()) * dir;
  });
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: "viewer",
      theme: "dark",
      categoryFilter: "all",
      typeFilter: "all",
      search: "",
      sortKey: "date",
      sortDir: "desc",
      toast: null,

      setRole: (role) => set({ role }),
      setTheme: (theme) => set({ theme }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [
            {
              ...t,
              id: typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID()
                : `tx-${Date.now()}`,
            },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((x) =>
            x.id === id ? { ...x, ...patch } : x
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((x) => x.id !== id),
        })),

      resetDemoData: () => set({ transactions: mockTransactions }),

      setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
      setTypeFilter: (typeFilter) => set({ typeFilter }),
      setSearch: (search) => set({ search }),
      setSort: (sortKey, sortDir) => set({ sortKey, sortDir }),
      toggleSortDir: () =>
        set((s) => ({
          sortDir: s.sortDir === "asc" ? "desc" : "asc",
        })),
      showToast: (message) =>
        set(() => ({
          toast: { id: Date.now(), message },
        })),
      clearToast: () => set({ toast: null }),
    }),
    {
      name: "finance-dashboard",
      version: 3,
      storage: createJSONStorage(() => {
        if (typeof window === "undefined") {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return window.localStorage;
      }),
      migrate: (persisted, version) => {
        const p = persisted as Partial<FinanceState> | undefined;
        if (!p) return persisted;

        // If a user already has persisted data from an older seed set,
        // refresh to the latest demo dataset so changes in `mockData.ts` are visible.
        if ((version ?? 0) < 3) {
          return {
            ...p,
            transactions: mockTransactions,
          } as FinanceState;
        }

        return persisted;
      },
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        theme: s.theme,
        categoryFilter: s.categoryFilter,
        typeFilter: s.typeFilter,
        search: s.search,
        sortKey: s.sortKey,
        sortDir: s.sortDir,
      }),
    }
  )
);
