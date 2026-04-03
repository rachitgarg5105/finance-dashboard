"use client";

import { format } from "date-fns";
import { formatInr } from "@/lib/formatCurrency";
import { currentBalance, monthlyIncomeExpense } from "@/lib/financeUtils";
import { useFinanceStore } from "@/store/useFinanceStore";

export default function SummaryCards() {
  const all = useFinanceStore((s) => s.transactions);
  const now = new Date();
  const { income, expense } = monthlyIncomeExpense(all, now);
  const balance = currentBalance(all);

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Total balance
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
          {formatInr(balance)}
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Simulated balance including all activity
        </p>
      </article>
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Income ({format(now, "MMM yyyy")})
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
          {formatInr(income)}
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Credited this calendar month
        </p>
      </article>
      <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Expenses ({format(now, "MMM yyyy")})
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-rose-600 dark:text-rose-400">
          {formatInr(expense)}
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Debited this calendar month
        </p>
      </article>
    </section>
  );
}
