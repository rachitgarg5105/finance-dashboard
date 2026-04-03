"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Transaction, TransactionType } from "@/types/finance";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from "@/lib/mockData";
import { useFinanceStore } from "@/store/useFinanceStore";

type Props = {
  open: boolean;
  onClose: () => void;
  initial?: Transaction | null;
};

type FormState = {
  date: string;
  amount: string;
  category: string;
  type: TransactionType;
  description: string;
};

const empty: FormState = {
  date: new Date().toISOString().slice(0, 10),
  amount: "",
  category: EXPENSE_CATEGORIES[0],
  type: "expense",
  description: "",
};

export default function TransactionModal({ open, onClose, initial }: Props) {
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const updateTransaction = useFinanceStore((s) => s.updateTransaction);
  const [form, setForm] = useState<FormState>(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (initial) {
      setForm({
        date: initial.date,
        amount: String(initial.amount),
        category: initial.category,
        type: initial.type,
        description: initial.description,
      });
    } else {
      setForm({
        ...empty,
        date: new Date().toISOString().slice(0, 10),
      });
    }
  }, [open, initial]);

  if (!open) return null;

  const categories =
    form.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.date || !form.description.trim()) {
      setError("Date and description are required.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Amount must be a positive number.");
      return;
    }
    const allowed = categories as readonly string[];
    if (!form.category || !allowed.includes(form.category)) {
      setError("Pick a valid category for this type.");
      return;
    }
    const payload = {
      date: form.date,
      amount,
      category: form.category,
      type: form.type,
      description: form.description.trim(),
    };
    if (initial) {
      updateTransaction(initial.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-600 dark:bg-slate-800">
        <h2
          id="tx-modal-title"
          className="text-lg font-semibold text-slate-900 dark:text-white"
        >
          {initial ? "Edit transaction" : "Add transaction"}
        </h2>
        <form onSubmit={submit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="tx-modal-type"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Type
            </label>
            <select
              id="tx-modal-type"
              value={form.type}
              onChange={(e) => {
                const type = e.target.value as TransactionType;
                const nextCats =
                  type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
                setForm((f) => ({
                  ...f,
                  type,
                  category: (nextCats as readonly string[]).includes(f.category)
                    ? f.category
                    : nextCats[0],
                }));
              }}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="tx-modal-date"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Date
            </label>
            <input
              id="tx-modal-date"
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label
              htmlFor="tx-modal-amount"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Amount (INR)
            </label>
            <input
              id="tx-modal-amount"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.amount}
              onChange={(e) =>
                setForm((f) => ({ ...f, amount: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label
              htmlFor="tx-modal-category"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Category
            </label>
            <select
              id="tx-modal-category"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="tx-modal-description"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Description
            </label>
            <input
              id="tx-modal-description"
              type="text"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              placeholder="What was this for?"
            />
          </div>
          {error && (
            <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-emerald-500"
            >
              {initial ? "Save" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
