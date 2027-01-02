const API_ORIGIN = (
  import.meta.env.VITE_API_BASE || "https://back.marinebiodiversityconservation.com"
).replace(/\/+$/, "");

export const BASE_URL = `${API_ORIGIN}/api`;
export const SOCKET_URL = API_ORIGIN;

// MBCT admin API (AI news public feed). Set VITE_MBCT_API_BASE in .env for production.
const MBCT_API_ORIGIN = (
  import.meta.env.VITE_MBCT_API_BASE || "http://127.0.0.1:7071"
).replace(/\/+$/, "");

export const MBCT_API_BASE = MBCT_API_ORIGIN;
