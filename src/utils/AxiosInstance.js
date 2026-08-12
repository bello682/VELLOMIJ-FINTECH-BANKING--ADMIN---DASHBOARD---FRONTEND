import axios from "axios";
import { store } from "../store/store";
import { logout, refreshTokenSuccess } from "../store/slices/Authslice ";

// const BASE = import.meta.env.VITE_API_URL || "http://localhost:8006/Api_Url";
const BASE =
  import.meta.env.VITE_API_URL ||
  "https://vellomij-fintech-api-public.onrender.com/Api_Url";

const api = axios.create({
  baseURL: BASE,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
  // No withCredentials — admin uses Bearer token only, not cookies
  withCredentials: false,
});

// ── Request: attach admin token ───────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = store.getState().auth.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ── Response: handle 401 ─────────────────────────────────────────
// Only attempt refresh for routes that are NOT auth routes.
// Auth routes (login, register, forgot-password etc.) returning 401
// should never trigger a refresh — they ARE the auth routes.
const AUTH_ROUTES = [
  "/FintechAdmin/auth/login",
  "/FintechAdmin/auth/register",
  "/FintechAdmin/auth/refresh-token",
  "/FintechAdmin/auth/forgot-password",
  "/FintechAdmin/auth/verify-otp",
  "/FintechAdmin/auth/resend-otp",
  "/FintechAdmin/auth/reset-password",
];

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)));
  failedQueue = [];
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    const url = original?.url || "";

    // Don't attempt refresh if:
    // 1. Status is not 401
    // 2. Already retried
    // 3. This is an auth route itself
    const isAuthRoute = AUTH_ROUTES.some((route) => url.includes(route));

    if (status === 401 && !original._retry && !isAuthRoute) {
      if (isRefreshing) {
        // Queue while refresh is in-flight
        return new Promise((resolve, reject) =>
          failedQueue.push({ resolve, reject }),
        )
          .then((token) => {
            original.headers.Authorization = `Bearer ${token}`;
            return api(original);
          })
          .catch((err) => Promise.reject(err));
      }

      original._retry = true;
      isRefreshing = true;

      try {
        const currentToken = store.getState().auth.token;

        // Call refresh with current (possibly expired) token in header
        const { data } = await axios.post(
          `${BASE}/FintechAdmin/auth/refresh-token`,
          {},
          {
            headers: { Authorization: `Bearer ${currentToken}` },
            withCredentials: false,
          },
        );

        const newToken = data.token;
        store.dispatch(refreshTokenSuccess(newToken));
        api.defaults.headers.common.Authorization = `Bearer ${newToken}`;
        processQueue(null, newToken);

        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original);
      } catch (refreshError) {
        // Refresh itself failed — session is dead, log out
        processQueue(refreshError, null);
        store.dispatch(logout());
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Format error message for UI
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unexpected error occurred.";

    return Promise.reject({ ...error, message });
  },
);

export default api;
