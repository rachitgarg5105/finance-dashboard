import {
  eachMonthOfInterval,
  endOfMonth,
  format,
  parseISO,
  startOfMonth,
  subMonths,
} from "date-fns";
import type { Transaction } from "@/types/finance";
import { STARTING_BALANCE } from "@/lib/mockData";

export function netForTransaction(t: Transaction): number {
  return t.type === "income" ? t.amount : -t.amount;
}

export function currentBalance(transactions: Transaction[]): number {
  const net = transactions.reduce((sum, t) => sum + netForTransaction(t), 0);
  return STARTING_BALANCE + net;
}

export interface MonthlyPoint {
  monthKey: string;
  label: string;
  balance: number;
}

/** End-of-month balance for the last `monthsBack` months (inclusive of current month). */
export function balanceTrendSeries(
  transactions: Transaction[],
  monthsBack = 6,
  referenceDate = new Date()
): MonthlyPoint[] {
  const end = endOfMonth(referenceDate);
  const start = startOfMonth(subMonths(end, monthsBack - 1));
  const months = eachMonthOfInterval({ start, end });

  const sorted = [...transactions].sort(
    (a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime()
  );

  const points: MonthlyPoint[] = [];
  let running = STARTING_BALANCE;
  let i = 0;

  for (const m of months) {
    const mEnd = endOfMonth(m);
    while (i < sorted.length && parseISO(sorted[i].date) <= mEnd) {
      running += netForTransaction(sorted[i]);
      i += 1;
    }
    points.push({
      monthKey: format(m, "yyyy-MM"),
      label: format(m, "MMM yyyy"),
      balance: running,
    });
  }

  return points;
}

export interface CategorySpend {
  category: string;
  amount: number;
}

export function spendingByCategory(
  transactions: Transaction[],
  opts?: { from?: Date; to?: Date }
): CategorySpend[] {
  const from = opts?.from;
  const to = opts?.to;

  const map = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    const d = parseISO(t.date);
    if (from && d < from) continue;
    if (to && d > to) continue;
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }
  return [...map.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function sumByType(
  transactions: Transaction[],
  type: Transaction["type"]
): number {
  return transactions
    .filter((t) => t.type === type)
    .reduce((s, t) => s + t.amount, 0);
}

export function monthlyIncomeExpense(
  transactions: Transaction[],
  month: Date
): { income: number; expense: number } {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    const d = parseISO(t.date);
    if (d < start || d > end) continue;
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  }
  return { income, expense };
}

export interface InsightData {
  topExpenseCategory: { name: string; amount: number } | null;
  lastMonthVsPrev: {
    label: string;
    expenseDelta: number;
    incomeDelta: number;
    prevLabel: string;
  } | null;
  savingsRate: number | null;
  note: string;
}

export function buildInsights(
  transactions: Transaction[],
  referenceDate = new Date()
): InsightData {
  const thisMonth = startOfMonth(referenceDate);
  const prevMonth = startOfMonth(subMonths(thisMonth, 1));

  const thisStats = monthlyIncomeExpense(transactions, thisMonth);
  const prevStats = monthlyIncomeExpense(transactions, prevMonth);

  const expenseOnly = transactions.filter((t) => t.type === "expense");
  const byCat = spendingByCategory(expenseOnly, {
    from: thisMonth,
    to: endOfMonth(referenceDate),
  });
  const top = byCat[0];

  const expenseDelta = thisStats.expense - prevStats.expense;
  const incomeDelta = thisStats.income - prevStats.income;

  const net = thisStats.income - thisStats.expense;
  const savingsRate =
    thisStats.income > 0 ? net / thisStats.income : null;

  let note =
    savingsRate != null && savingsRate >= 0.2
      ? "You are saving a healthy share of income this month."
      : savingsRate != null && savingsRate < 0
        ? "Expenses exceeded income this month — worth a quick review."
        : "Track categories below to spot easy wins.";

  if (top && top.amount > thisStats.expense * 0.35) {
    note = `"${top.category}" is over a third of spending this month — a good place to optimize.`;
  }

  return {
    topExpenseCategory: top
      ? { name: top.category, amount: top.amount }
      : null,
    lastMonthVsPrev: {
      label: format(thisMonth, "MMMM yyyy"),
      prevLabel: format(prevMonth, "MMMM yyyy"),
      expenseDelta,
      incomeDelta,
    },
    savingsRate,
    note,
  };
}
