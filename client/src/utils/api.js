// src/utils/api.js
// Utility for making authenticated API requests to the Python backend

const API_URL = "http://localhost:5000";

export function getToken() {
  return localStorage.getItem("fitmax_token");
}

export function setToken(token) {
  localStorage.setItem("fitmax_token", token);
}

export function clearToken() {
  localStorage.removeItem("fitmax_token");
}

export async function apiRequest(path, { method = "GET", body, token, ...options } = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}
