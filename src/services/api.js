const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const getToken = () => localStorage.getItem("invoiceflow-token");

export async function apiRequest(path, options = {}) {
  const token = options.token || getToken();
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...options
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || "Request failed");
  }

  if (res.status === 204) return null;
  return res.json();
}

export const authApi = {
  signup: (payload) =>
    apiRequest("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  login: (payload) =>
    apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    })
};

export const customerApi = {
  list: () => apiRequest("/api/customers"),
  create: (payload) =>
    apiRequest("/api/customers", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  remove: (id) =>
    apiRequest(`/api/customers/${id}`, {
      method: "DELETE"
    })
};

export const productApi = {
  list: () => apiRequest("/api/products"),
  create: (payload) =>
    apiRequest("/api/products", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  remove: (id) =>
    apiRequest(`/api/products/${id}`, {
      method: "DELETE"
    })
};

export const invoiceApi = {
  list: () => apiRequest("/api/invoices"),
  create: (payload) =>
    apiRequest("/api/invoices", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  remove: (id) =>
    apiRequest(`/api/invoices/${id}`, {
      method: "DELETE"
    }),
  get: (id) => apiRequest(`/api/invoices/${id}`)
};

export const settingsApi = {
  get: () => apiRequest("/api/settings"),
  update: (payload) =>
    apiRequest("/api/settings", {
      method: "PUT",
      body: JSON.stringify(payload)
    })
};
