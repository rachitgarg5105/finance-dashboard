"use client";

import { useEffect, useRef, useState } from "react";
import type { Role } from "@/types/finance";

const ROLE_LABELS: Record<Role, string> = {
  viewer: "Viewer (read-only)",
  admin: "Admin (edit)",
};

type Props = {
  role: Role;
  onChange: (role: Role) => void;
  className?: string;
};

export default function RolePicker({ role, onChange, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const expandedAttr: "true" | "false" = open ? "true" : "false";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={expandedAttr}
        aria-haspopup="listbox"
        aria-label="Role"
        onClick={() => setOpen((v) => !v)}
        className="flex h-full w-full min-w-0 items-center justify-between gap-1.5 rounded-md border-0 bg-transparent px-0.5 py-0 text-left text-xs font-medium text-slate-800 outline-none ring-0 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 dark:text-slate-100 dark:hover:text-white"
      >
        <span className="flex min-w-0 flex-1 items-center gap-1.5">
          <span className="shrink-0 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Role
          </span>
          <span className="min-w-0 truncate">{ROLE_LABELS[role]}</span>
        </span>
        <svg
          className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform dark:text-slate-400 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Choose role"
          className="absolute left-0 right-0 top-[calc(100%+4px)] z-50 overflow-hidden rounded-lg border border-slate-200/90 bg-white py-0.5 shadow-lg ring-1 ring-black/5 dark:border-slate-600 dark:bg-slate-800 dark:ring-white/10"
        >
          {(["viewer", "admin"] as const).map((value) => (
            <li key={value} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={role === value ? "true" : "false"}
                className={`w-full px-2.5 py-2 text-left text-xs transition-colors hover:bg-slate-100 dark:hover:bg-slate-700/80 ${
                  role === value
                    ? "bg-emerald-50 font-medium text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-100"
                    : "text-slate-800 dark:text-slate-100"
                }`}
                onClick={() => {
                  onChange(value);
                  setOpen(false);
                }}
              >
                {ROLE_LABELS[value]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
