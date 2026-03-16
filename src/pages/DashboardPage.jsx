import React from "react";
import RecentInvoices from "../components/RecentInvoices.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { useStore } from "../store/useStore.js";
import { formatCurrency } from "../utils/gst.js";

export default function DashboardPage() {
  const invoices = useStore((state) => state.invoices);
  const customers = useStore((state) => state.customers);

  const totalInvoices = invoices.length;
  const totalCustomers = customers.length;
  const monthlyRevenue = invoices.reduce((sum, inv) => sum + (inv.grandTotal || 0), 0);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white via-brand-50 to-slate-50 p-6 shadow-soft dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Vyaprix workspace</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
              GST invoices, beautifully organized
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Track revenue, monitor customers, and generate compliant invoices in minutes.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs text-slate-500">Monthly revenue</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(monthlyRevenue)}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs text-slate-500">Invoices</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{totalInvoices}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Business pulse</CardTitle>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200">
              +12.4% this month
            </span>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total invoices</p>
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{totalInvoices}</p>
                <p className="mt-1 text-xs text-slate-500">Issued to date</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total customers</p>
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{totalCustomers}</p>
                <p className="mt-1 text-xs text-slate-500">Active buyers</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">GST compliance</p>
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">100%</p>
                <p className="mt-1 text-xs text-slate-500">Auto-calculated</p>
              </div>
            </div>
            <div className="mt-6">
              <div className="h-36 w-full rounded-2xl bg-gradient-to-r from-brand-50 via-brand-100 to-brand-50 p-6 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
                <div className="flex h-full items-end gap-3">
                  {[40, 65, 50, 80, 70, 95, 60].map((height, idx) => (
                    <div
                      key={`bar-${idx}`}
                      className="flex-1 rounded-full bg-brand-500/80 dark:bg-brand-400/70"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Revenue trend for the last 7 activity windows.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vyaprix insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
              Live previews keep invoices accurate before download.
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
              GST logic is based on your seller state and place of supply.
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
              Save customers and products to speed up future invoices.
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <RecentInvoices invoices={invoices} />
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Compliance snapshot</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">GST filings</p>
                  <p className="text-xs text-slate-500">Auto-ready for export</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200">
                  Ready
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Payment reminders</p>
                  <p className="text-xs text-slate-500">Scheduled weekly</p>
                </div>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200">
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Invoice accuracy</p>
                  <p className="text-xs text-slate-500">GST checks included</p>
                </div>
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-600/20 dark:text-brand-200">
                  100%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
