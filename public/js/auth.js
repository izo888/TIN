import { apiGet, apiPost } from "./api.js";

export async function me() {
  return apiGet("/api/auth/me");
}

export async function login(email, password) {
  return apiPost("/api/auth/login", { email, password });
}

export async function register(name, email, password) {
  return apiPost("/api/auth/register", { name, email, password });
}

export async function logout() {
  return apiPost("/api/auth/logout");
}
