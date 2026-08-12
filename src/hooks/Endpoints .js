import api from "../utils/AxiosInstance";

// ── Admin Auth ────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post("/FintechAdmin/auth/register", data),
  login: (data) => api.post("/FintechAdmin/auth/login", data),
  refreshToken: () => api.post("/FintechAdmin/auth/refresh-token"),
  forgotPassword: (email) =>
    api.post("/FintechAdmin/auth/forgot-password", { email }),
  verifyOtp: (data) => api.post("/FintechAdmin/auth/verify-otp", data),
  resendOtp: (email) => api.post("/FintechAdmin/auth/resend-otp", { email }),
  resetPassword: (data) => api.post("/FintechAdmin/auth/reset-password", data),
  getMe: () => api.get("/FintechAdmin/auth/me"),
};

// ── Admin — User Management ───────────────────────────────────────
export const adminAPI = {
  // Dashboard
  getDashboardStats: () => api.get("/FintechAdmin/dashboard-stats"),

  // Users (admin managing platform users — still hits prisma.user, controlled by admin)
  searchUsers: (query, page) =>
    api.get("/FintechAdmin/search-users", { params: { query, page } }),
  freezeUser: (userId) => api.patch(`/FintechAdmin/freeze-user/${userId}`),
  updateUserLimit: (userId, newLimit) =>
    api.patch(`/FintechAdmin/update-user-limit/${userId}`, { newLimit }),

  // KYC
  getPendingKYCs: () => api.get("/FintechAdmin/get-pending-kycs"),
  updateKycStatus: (data) => api.patch("/FintechAdmin/update-kyc-status", data),

  // Transactions
  getTransactions: (params) =>
    api.get("/FintechAdmin/transactions", { params }),
  getTransactionById: (id) => api.get(`/FintechAdmin/transactions/${id}`),

  // Support
  getTickets: (params) => api.get("/FintechAdmin/tickets", { params }),
  replyToTicket: (ticketId, message) =>
    api.post(`/FintechAdmin/tickets/${ticketId}/reply`, { message }),
  updateTicketStatus: (ticketId, status) =>
    api.patch(`/FintechAdmin/tickets/${ticketId}/status`, { status }),
};

// ── Transactions ──────────────────────────────────────────────────
export const transactionsAPI = {
  getAll: (params) => api.get("/transactions", { params }),
  getById: (id) => api.get(`/transactions/${id}`),
  reverse: (id) => api.post(`/transactions/${id}/reverse`),
};

// ── Support ───────────────────────────────────────────────────────
export const supportAPI = {
  getTickets: (params) => api.get("/support/tickets", { params }),
  getById: (id) => api.get(`/support/tickets/${id}`),
  reply: (id, msg) =>
    api.post(`/support/tickets/${id}/reply`, { message: msg }),
  updateStatus: (id, status) =>
    api.patch(`/support/tickets/${id}/status`, { status }),
};

// ── Notifications ─────────────────────────────────────────────────
export const notificationsAPI = {
  getAll: () => api.get("/notifications"),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch("/notifications/read-all"),
};
