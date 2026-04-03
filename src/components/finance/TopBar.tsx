"use client";

import { useShallow } from "zustand/react/shallow";
import {
  selectFilteredTransactions,
  useFinanceStore,
} from "@/store/useFinanceStore";
import {
  downloadTextFile,
  transactionsToCsv,
  transactionsToJson,
} from "@/lib/exportTransactions";
import RolePicker from "./RolePicker";

/** Shared width/height so toolbar controls align; role text truncates if needed. */
const CONTROL_W = "h-8 w-32 shrink-0 sm:h-9 sm:w-36";

const controlBase = `${CONTROL_W} inline-flex items-center justify-center rounded-lg border border-slate-200/80 bg-white/90 px-2.5 text-xs font-medium text-slate-800 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md active:translate-y-0 active:shadow-sm dark:border-slate-600/80 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700/90`;

const buttonControl = `${controlBase} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70`;

const roleShell = `${controlBase} justify-start px-2`;

export default function TopBar() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);
  const theme = useFinanceStore((s) => s.theme);
  const setTheme = useFinanceStore((s) => s.setTheme);
  const showToast = useFinanceStore((s) => s.showToast);
  const transactions = useFinanceStore(
    useShallow(selectFilteredTransactions)
  );

  return (
    <header className="sticky top-0 z-20 flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-xl transition-colors dark:border-slate-700/70 dark:bg-slate-900/75 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Personal finance
        </p>
        <h1 className="truncate text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Dashboard
        </h1>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:justify-end sm:gap-2.5">
        <button
          type="button"
          onClick={() => {
            const next = theme === "dark" ? "light" : "dark";
            setTheme(next);
            showToast(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
          }}
          className={buttonControl}
        >
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>

        <RolePicker
          role={role}
          className={roleShell}
          onChange={(nextRole) => {
            setRole(nextRole);
            showToast(
              nextRole === "admin"
                ? "Switched to Admin (can edit)"
                : "Switched to Viewer (read-only)"
            );
          }}
        />

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              downloadTextFile(
                "transactions.csv",
                transactionsToCsv(transactions)
              );
            }}
            className={buttonControl}
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => {
              downloadTextFile(
                "transactions.json",
                transactionsToJson(transactions),
                "application/json"
              );
            }}
            className={buttonControl}
          >
            Export JSON
          </button>
        </div>
      </div>
    </header>
  );
}
