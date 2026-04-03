"use client";

import BalanceTrendChart from "./BalanceTrendChart";
import FinanceProviders from "./FinanceProviders";
import InsightsPanel from "./InsightsPanel";
import SpendingBreakdownChart from "./SpendingBreakdownChart";
import SummaryCards from "./SummaryCards";
import TopBar from "./TopBar";
import TransactionsPanel from "./TransactionsPanel";
import Toast from "./Toast";

export default function FinanceDashboard() {
  return (
    <FinanceProviders>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
          <TopBar />
          <div className="mt-8 space-y-8">
            <SummaryCards />
            <div className="grid gap-8 lg:grid-cols-2">
              <BalanceTrendChart />
              <SpendingBreakdownChart />
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <TransactionsPanel />
              </div>
              <div className="lg:col-span-1">
                <InsightsPanel />
              </div>
            </div>
          </div>
        </div>
        <Toast />
      </div>
    </FinanceProviders>
  );
}
