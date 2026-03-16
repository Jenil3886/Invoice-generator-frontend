import { create } from "zustand";

const defaultSettings = {
  businessName: "",
  gstin: "",
  address: "",
  phone: "",
  email: "",
  state: "Maharashtra",
  logo: ""
};

const loadAuth = () => {
  try {
    const raw = localStorage.getItem("invoiceflow-auth");
    const token = localStorage.getItem("invoiceflow-token");
    if (!raw) {
      return token ? { token, user: null } : null;
    }
    const parsed = JSON.parse(raw);
    return parsed || (token ? { token, user: null } : null);
  } catch {
    return null;
  }
};

const persistAuth = (auth) => {
  try {
    localStorage.setItem("invoiceflow-auth", JSON.stringify(auth));
    if (auth?.token) {
      localStorage.setItem("invoiceflow-token", auth.token);
    } else {
      localStorage.removeItem("invoiceflow-token");
    }
  } catch {
    // ignore
  }
};

export const useStore = create((set, get) => {
  const persisted = loadAuth();

  const store = {
    auth: persisted || { token: null, user: null },
    settings: defaultSettings,
    customers: [],
    products: [],
    invoices: [],
    setAuth: (auth) =>
      set(() => {
        persistAuth(auth);
        return { auth };
      }),
    logout: () =>
      set((state) => {
        const next = { ...state, auth: { token: null, user: null } };
        persistAuth(next.auth);
        return next;
      }),
    updateSettings: (payload) =>
      set((state) => {
        const next = { ...state, settings: { ...state.settings, ...payload } };
        return next;
      }),
    setSettings: (settings) => set((state) => ({ ...state, settings })),
    setCustomers: (customers) => set((state) => ({ ...state, customers })),
    addCustomer: (customer) =>
      set((state) => {
        const next = { ...state, customers: [...state.customers, customer] };
        return next;
      }),
    setProducts: (products) => set((state) => ({ ...state, products })),
    addProduct: (product) =>
      set((state) => {
        const next = { ...state, products: [...state.products, product] };
        return next;
      }),
    setInvoices: (invoices) => set((state) => ({ ...state, invoices })),
    addInvoice: (invoice) =>
      set((state) => {
        const next = { ...state, invoices: [invoice, ...state.invoices] };
        return next;
      }),
    deleteInvoice: (id) =>
      set((state) => {
        const next = {
          ...state,
          invoices: state.invoices.filter((inv) => inv.id !== id && inv._id !== id)
        };
        return next;
      })
  };

  return store;
});

export const generateInvoiceNumber = (invoices = []) => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const yyyymm = `${y}${m}`;
  const sequenceKey = `invoiceflow-seq-${yyyymm}`;

  const maxFromInvoices = invoices.reduce((max, inv) => {
    const match = String(inv.invoiceNumber || "").match(
      new RegExp(`^${yyyymm}(\\d{3})$`)
    );
    if (!match) return max;
    const num = Number(match[1]);
    return Number.isFinite(num) ? Math.max(max, num) : max;
  }, 0);

  let seq = Number(localStorage.getItem(sequenceKey) || 0);
  if (!Number.isFinite(seq)) seq = 0;
  seq = Math.max(seq, maxFromInvoices) + 1;
  localStorage.setItem(sequenceKey, String(seq));

  return `${yyyymm}${String(seq).padStart(3, "0")}`;
};
