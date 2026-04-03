"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatInr, formatInrAxis } from "@/lib/formatCurrency";
import { balanceTrendSeries } from "@/lib/financeUtils";
import { useFinanceStore } from "@/store/useFinanceStore";
import { useIsClient } from "./useIsClient";

export default function BalanceTrendChart() {
  const isClient = useIsClient();
  const transactions = useFinanceStore((s) => s.transactions);
  const data = balanceTrendSeries(transactions, 6);

  if (data.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center rounded-2xl border border-dashed border-slate-200 text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">
        Add transactions to see your balance trend.
      </div>
    );
  }

  const body = !isClient ? (
    <div className="mt-4 flex h-[280px] items-center justify-center text-sm text-slate-500 dark:text-slate-400">
      Loading chart…
    </div>
  ) : (
    <div className="mt-4 h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            className="stroke-slate-200 dark:stroke-slate-600"
            vertical={false}
          />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "currentColor" }}
            className="text-slate-500"
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tickFormatter={(v) => formatInrAxis(Number(v))}
            tick={{ fontSize: 11, fill: "currentColor" }}
            className="text-slate-500"
            tickLine={false}
            axisLine={false}
            width={56}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid rgb(226 232 240)",
            }}
            formatter={(value: number | string) =>
              formatInr(Number(value))
            }
            labelFormatter={(label) => label}
          />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="#059669"
            strokeWidth={2}
            fill="url(#balanceFill)"
            name="Balance"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        Balance trend
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        End-of-month balance over the last six months
      </p>
      {body}
    </div>
  );
}
