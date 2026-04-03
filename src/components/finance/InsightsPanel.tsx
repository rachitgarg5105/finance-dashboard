"use client";

import { format } from "date-fns";
import { formatInr } from "@/lib/formatCurrency";
import { buildInsights } from "@/lib/financeUtils";
import { useFinanceStore } from "@/store/useFinanceStore";

export default function InsightsPanel() {
  const transactions = useFinanceStore((s) => s.transactions);
  const insight = buildInsights(transactions, new Date());

  const vs = insight.lastMonthVsPrev;

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-emerald-50/80 to-white p-5 shadow-sm dark:border-slate-700/80 dark:from-emerald-950/30 dark:to-slate-800/50">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        Insights
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Quick takeaways from your data
      </p>
      <ul className="mt-4 space-y-4">
        <li className="rounded-xl bg-white/80 p-4 dark:bg-slate-900/40">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Highest spending category
          </p>
          {insight.topExpenseCategory ? (
            <p className="mt-1 text-base font-medium text-slate-900 dark:text-white">
              {insight.topExpenseCategory.name}{" "}
              <span className="text-rose-600 dark:text-rose-400">
                ({formatInr(insight.topExpenseCategory.amount)})
              </span>{" "}
              in {format(new Date(), "MMMM")}
            </p>
          ) : (
            <p className="mt-1 text-sm text-slate-500">No expense data for this month.</p>
          )}
        </li>
        {vs && (
          <li className="rounded-xl bg-white/80 p-4 dark:bg-slate-900/40">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Month over month
            </p>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
              <span className="font-semibold text-slate-900 dark:text-white">
                {vs.label}
              </span>{" "}
              vs {vs.prevLabel}: expenses{" "}
              {vs.expenseDelta === 0 ? (
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  flat
                </span>
              ) : (
                <span
                  className={
                    vs.expenseDelta > 0
                      ? "font-medium text-rose-600 dark:text-rose-400"
                      : "font-medium text-emerald-600 dark:text-emerald-400"
                  }
                >
                  {vs.expenseDelta > 0 ? "up" : "down"}{" "}
                  {formatInr(Math.abs(vs.expenseDelta))}
                </span>
              )}
              , income{" "}
              {vs.incomeDelta === 0 ? (
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  flat
                </span>
              ) : (
                <span
                  className={
                    vs.incomeDelta > 0
                      ? "font-medium text-emerald-600 dark:text-emerald-400"
                      : "font-medium text-rose-600 dark:text-rose-400"
                  }
                >
                  {vs.incomeDelta > 0 ? "up" : "down"}{" "}
                  {formatInr(Math.abs(vs.incomeDelta))}
                </span>
              )}
            </p>
          </li>
        )}
        <li className="rounded-xl bg-white/80 p-4 dark:bg-slate-900/40">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Savings rate ({format(new Date(), "MMMM")})
          </p>
          {insight.savingsRate != null ? (
            <p className="mt-1 text-base font-medium text-slate-900 dark:text-white">
              {(insight.savingsRate * 100).toFixed(1)}% of income kept after
              expenses
            </p>
          ) : (
            <p className="mt-1 text-sm text-slate-500">Not enough income data.</p>
          )}
        </li>
        <li className="rounded-xl border border-emerald-200/60 bg-emerald-50/50 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/20">
          <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {insight.note}
          </p>
        </li>
      </ul>
    </section>
  );
}
