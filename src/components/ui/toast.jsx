import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { cn } from "../../utils/cn";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const pushToast = useCallback((toast) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const next = { id, type: "success", duration: 3000, ...toast };
    setToasts((prev) => [...prev, next]);
    setTimeout(() => removeToast(id), next.duration);
  }, [removeToast]);

  const value = useMemo(() => ({ pushToast }), [pushToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="no-print fixed right-6 top-6 z-50 flex max-w-sm flex-col gap-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "rounded-xl border border-slate-100 bg-white px-4 py-3 text-sm shadow-soft",
              toast.type === "error" && "border-red-200"
            )}
          >
            <div className="font-semibold text-slate-900">{toast.title}</div>
            {toast.message && (
              <div className="mt-1 text-xs text-slate-500">{toast.message}</div>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}
