const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const registerUser = (payload) =>
  request("/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginUser = (payload) =>
  request("/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getExpenses = (token) =>
  request("/expenses", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export const addExpense = (payload, token) =>
  request("/expense", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
