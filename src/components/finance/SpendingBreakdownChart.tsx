"use client";

import { endOfMonth, format, parseISO, startOfMonth } from "date-fns";
import { useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatInr } from "@/lib/formatCurrency";
import { spendingByCategory } from "@/lib/financeUtils";
import { useFinanceStore } from "@/store/useFinanceStore";
import { useIsClient } from "./useIsClient";

const COLORS = [
  "#059669",
  "#0d9488",
  "#0891b2",
  "#2563eb",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#ca8a04",
];

export default function SpendingBreakdownChart() {
  const isClient = useIsClient();
  const transactions = useFinanceStore((s) => s.transactions);
  const now = new Date();

  const monthOptions = useMemo(() => {
    const seen = new Map<string, Date>();
    for (const t of transactions) {
      const d = parseISO(t.date);
      const key = format(d, "yyyy-MM");
      if (!seen.has(key)) {
        seen.set(key, startOfMonth(d));
      }
    }
    const list = Array.from(seen.values()).sort((a, b) => a.getTime() - b.getTime());
    if (list.length === 0) return [];
    return list.map((d) => ({
      value: format(d, "yyyy-MM"),
      label: format(d, "MMM yyyy"),
      date: d,
    }));
  }, [transactions]);

  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const activeMonth =
    monthOptions.find((m) => m.value === selectedKey) ??
    monthOptions.find((m) => format(now, "yyyy-MM") === m.value) ??
    monthOptions[monthOptions.length - 1];

  const from = activeMonth ? startOfMonth(activeMonth.date) : startOfMonth(now);
  const to = activeMonth ? endOfMonth(activeMonth.date) : endOfMonth(now);

  const data = spendingByCategory(transactions, { from, to });

  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Spending by category
        </h2>
        {monthOptions.length > 0 && (
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            No expenses recorded for{" "}
            {format(from, "MMM yyyy")}.
          </p>
        )}
        {monthOptions.length === 0 && (
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            No expense data yet.
          </p>
        )}
        <div className="mt-8 flex h-[220px] items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">
          No expenses recorded for this month yet.
        </div>
      </div>
    );
  }

  const chartBlock = !isClient ? (
    <div className="mt-4 flex h-[260px] items-center justify-center text-sm text-slate-500 dark:text-slate-400">
      Loading chart…
    </div>
  ) : (
    <div className="mt-4 h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            innerRadius={56}
            outerRadius={88}
            paddingAngle={2}
          >
            {data.map((_, i) => (
              <Cell
                key={data[i].category}
                fill={COLORS[i % COLORS.length]}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number | string) =>
              formatInr(Number(value))
            }
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Spending by category
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {activeMonth
              ? `Expenses for ${format(activeMonth.date, "MMM yyyy")}`
              : "Monthly expenses"}
          </p>
        </div>
        {monthOptions.length > 1 && (
          <div className="mt-1 sm:mt-0">
            <label className="sr-only" htmlFor="spend-month">
              Month
            </label>
            <select
              id="spend-month"
              value={activeMonth?.value ?? ""}
              onChange={(e) => setSelectedKey(e.target.value || null)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-800 shadow-sm dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            >
              {monthOptions
                .slice()
                .sort((a, b) => b.date.getTime() - a.date.getTime())
                .map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
            </select>
          </div>
        )}
      </div>
      {chartBlock}
      <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
        {data.map((row, i) => (
          <li
            key={row.category}
            className="flex items-center justify-between gap-2 text-slate-600 dark:text-slate-300"
          >
            <span className="flex items-center gap-2 min-w-0">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
              <span className="truncate">{row.category}</span>
            </span>
            <span className="shrink-0 tabular-nums font-medium text-slate-900 dark:text-white">
              {formatInr(row.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
