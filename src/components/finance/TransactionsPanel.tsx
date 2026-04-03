"use client";

import { format, parseISO } from "date-fns";
import { useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import type { Transaction } from "@/types/finance";
import { formatInr } from "@/lib/formatCurrency";
import {
  selectFilteredTransactions,
  useFinanceStore,
} from "@/store/useFinanceStore";
import TransactionModal from "./TransactionModal";

export default function TransactionsPanel() {
  const role = useFinanceStore((s) => s.role);
  const categoryFilter = useFinanceStore((s) => s.categoryFilter);
  const setCategoryFilter = useFinanceStore((s) => s.setCategoryFilter);
  const typeFilter = useFinanceStore((s) => s.typeFilter);
  const setTypeFilter = useFinanceStore((s) => s.setTypeFilter);
  const search = useFinanceStore((s) => s.search);
  const setSearch = useFinanceStore((s) => s.setSearch);
  const sortKey = useFinanceStore((s) => s.sortKey);
  const sortDir = useFinanceStore((s) => s.sortDir);
  const setSort = useFinanceStore((s) => s.setSort);
  const toggleSortDir = useFinanceStore((s) => s.toggleSortDir);
  const transactionsAll = useFinanceStore((s) => s.transactions);
  const resetDemoData = useFinanceStore((s) => s.resetDemoData);

  const filtered = useFinanceStore(useShallow(selectFilteredTransactions));
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const uniqueCategories = useMemo(() => {
    const set = new Set<string>();
    transactionsAll.forEach((t) => set.add(t.category));
    return ["all", ...Array.from(set).sort()];
  }, [transactionsAll]);

  const emptyAll = transactionsAll.length === 0;
  const emptyFiltered = !emptyAll && filtered.length === 0;

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Transactions
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search, filter, and sort your activity
          </p>
        </div>
        {role === "admin" && (
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-emerald-500"
          >
            Add transaction
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
        <div className="flex-1 min-w-[180px]">
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Search
          </label>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Description, category, amount…"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <div className="w-full min-w-[140px] sm:w-auto">
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Category
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          >
            {uniqueCategories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All categories" : c}
              </option>
            ))}
          </select>
        </div>
        <div className="w-full min-w-[120px] sm:w-auto">
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Type
          </label>
          <select
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value as "all" | "income" | "expense")
            }
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {role === "viewer" && (
        <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600 dark:bg-slate-900/60 dark:text-slate-400">
          Viewer role: you can explore data but not change it. Switch to Admin
          to add or edit transactions.
        </p>
      )}

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-600">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500 dark:bg-slate-900/50 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400"
                  onClick={() => {
                    if (sortKey === "date") toggleSortDir();
                    else setSort("date", "desc");
                  }}
                >
                  Date
                  {sortKey === "date" && (
                    <span className="text-[10px]">{sortDir === "asc" ? "↑" : "↓"}</span>
                  )}
                </button>
              </th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3 text-right">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400"
                  onClick={() => {
                    if (sortKey === "amount") toggleSortDir();
                    else setSort("amount", "desc");
                  }}
                >
                  Amount
                  {sortKey === "amount" && (
                    <span className="text-[10px]">{sortDir === "asc" ? "↑" : "↓"}</span>
                  )}
                </button>
              </th>
              {role === "admin" && (
                <th className="px-4 py-3 text-right">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {emptyAll && (
              <tr>
                <td
                  colSpan={role === "admin" ? 6 : 5}
                  className="px-4 py-12 text-center text-slate-500 dark:text-slate-400"
                >
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    No transactions yet
                  </p>
                  <p className="mt-1 text-sm">
                    {role === "admin" ? (
                      <>
                        Add your first transaction, or{" "}
                        <button
                          type="button"
                          className="text-emerald-600 underline dark:text-emerald-400"
                          onClick={() => resetDemoData()}
                        >
                          restore demo data
                        </button>
                        .
                      </>
                    ) : (
                      "Switch to Admin and restore demo data if you cleared the app."
                    )}
                  </p>
                </td>
              </tr>
            )}
            {emptyFiltered && !emptyAll && (
              <tr>
                <td
                  colSpan={role === "admin" ? 6 : 5}
                  className="px-4 py-10 text-center text-slate-500 dark:text-slate-400"
                >
                  No transactions match your filters. Try adjusting search or
                  filters.
                </td>
              </tr>
            )}
            {!emptyAll &&
              filtered.map((t) => (
                <tr
                  key={t.id}
                  className="bg-white transition hover:bg-slate-50/80 dark:bg-slate-800/30 dark:hover:bg-slate-800/60"
                >
                  <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-600 dark:text-slate-300">
                    {format(parseISO(t.date), "MMM d, yyyy")}
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-slate-900 dark:text-slate-100">
                    {t.description}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">
                    {t.category}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        t.type === "income"
                          ? "rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                          : "rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
                      }
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-medium tabular-nums ${
                      t.type === "income"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {t.type === "income" ? "+" : "−"}
                    {formatInr(t.amount)}
                  </td>
                  {role === "admin" && (
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(t);
                          setModalOpen(true);
                        }}
                        className="text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        Edit
                      </button>
                    </td>
                  )}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <TransactionModal
        open={modalOpen}
        initial={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      />
    </section>
  );
}
