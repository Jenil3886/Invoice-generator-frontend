import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { cn } from "../utils/cn";
import { useStore } from "../store/useStore.js";
import { customerApi, productApi, invoiceApi, settingsApi } from "../services/api.js";

const navItems = [
  { label: "Dashboard", to: "/", icon: "grid" },
  { label: "Create Invoice", to: "/invoices/new", icon: "plus" },
  { label: "Customers", to: "/customers", icon: "users" },
  { label: "Products", to: "/products", icon: "box" },
  { label: "Invoice History", to: "/invoices", icon: "file" }
];

const iconMap = {
  grid: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  box: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 16V8a2 2 0 0 0-1-1.73L13 2.27a2 2 0 0 0-2 0L4 6.27A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z" />
      <path d="M3.3 7l8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  ),
  file: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8M16 17H8M10 9H8" />
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 1l2 2 3-1 1 3 3 1-1 3 2 2-2 2 1 3-3 1-1 3-3-1-2 2-2-2-3 1-1-3-3-1 1-3-2-2 2-2-1-3 3-1 1-3 3 1z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
};

export default function AppLayout({ children }) {
  const token = useStore((state) => state.auth.token);
  const user = useStore((state) => state.auth.user);
  const setCustomers = useStore((state) => state.setCustomers);
  const setProducts = useStore((state) => state.setProducts);
  const setInvoices = useStore((state) => state.setInvoices);
  const setSettings = useStore((state) => state.setSettings);
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const getInitialTheme = () => {
    if (typeof window === "undefined") return "light";
    const stored = localStorage.getItem("vyaprix-theme");
    if (stored === "light" || stored === "dark") return stored;
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  };
  const [theme, setTheme] = useState(getInitialTheme);

  const applyTheme = (value) => {
    const root = document.documentElement;
    const body = document.body;
    const isDark = value === "dark";
    root.classList.toggle("dark", isDark);
    body.classList.toggle("dark", isDark);
    root.setAttribute("data-theme", value);
    body.setAttribute("data-theme", value);
  };

  const userInitials = useMemo(() => {
    if (!user?.name) return "";
    const parts = user.name.trim().split(" ").filter(Boolean);
    const initials = parts.slice(0, 2).map((p) => p[0].toUpperCase()).join("");
    return initials;
  }, [user]);

  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("vyaprix-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!token) return;
    let mounted = true;

    const loadAll = async () => {
      try {
        const [customers, products, invoices, settings] = await Promise.all([
          customerApi.list(),
          productApi.list(),
          invoiceApi.list(),
          settingsApi.get()
        ]);
        if (!mounted) return;
        setCustomers(customers || []);
        setProducts(products || []);
        setInvoices(invoices || []);
        setSettings(settings || {});
      } catch (err) {
        console.error("Failed to load data", err);
      }
    };

    loadAll();
    return () => {
      mounted = false;
    };
  }, [token, setCustomers, setProducts, setInvoices, setSettings]);

  return (
    <div className="min-h-screen bg-cloud text-slateink dark:bg-slate-950 dark:text-slate-100">
      <div className="flex">
        <aside className="no-print sticky top-0 hidden h-screen w-72 flex-col overflow-y-auto border-r border-slate-100 bg-white px-6 py-8 dark:border-slate-800 dark:bg-slate-950 lg:flex">
          <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-4 text-white shadow-soft">
            <div className="text-lg font-extrabold">Vyaprix</div>
            <p className="mt-1 text-xs text-brand-100/90">GST invoicing for modern teams</p>
          </div>
          <div className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-400">Workspace</div>
          <nav className="mt-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800",
                    isActive && "bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-200"
                  )
                }
              >
                <span className="text-slate-400 dark:text-slate-500">{iconMap[item.icon]}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl border border-slate-100 bg-slate-50 p-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
            Tip: Save customers and products to speed up invoices.
          </div>
        </aside>
        <div className="flex-1">
          <header className="no-print sticky top-0 z-10 border-b border-slate-100 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">Vyaprix</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">A modern GST invoice workspace</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 lg:hidden"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open menu"
                  title="Menu"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex"
                  aria-pressed={theme === "dark"}
                >
                  <span className="text-xs">Theme: {theme === "dark" ? "Dark" : "Light"}</span>
                </button>
                <span className="hidden rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-600/20 dark:text-brand-200 sm:inline-flex">
                  Pro Workspace
                </span>
                <button
                  type="button"
                  onClick={() => navigate("/profile")}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-600"
                  aria-label="Open profile"
                  title="Profile"
                >
                  {userInitials}
                </button>
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-6 text-slate-900 dark:text-slate-100 sm:px-6 sm:py-8">
            {children}
          </main>
        </div>
      </div>
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-40 bg-slate-900/40 lg:hidden">
          <div className="absolute left-0 top-0 h-full w-72 bg-white p-6 shadow-soft dark:bg-slate-950">
            <div className="flex items-center justify-between">
              <div className="text-lg font-extrabold text-brand-700 dark:text-brand-200">Vyaprix</div>
              <button
                type="button"
                className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                onClick={() => setMobileOpen(false)}
              >
                Close
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800",
                      isActive && "bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-200"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/profile");
                }}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Profile
              </button>
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Switch to {theme === "dark" ? "Light" : "Dark"} mode
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
