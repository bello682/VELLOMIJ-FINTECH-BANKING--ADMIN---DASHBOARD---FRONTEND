import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "../../hooks/Endpoints ";

// ── Async Thunks ──────────────────────────────────────────────────

export const loginAdmin = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await authAPI.login(credentials);
      return data; // { success, token, admin: { id, fullName, email, role } }
    } catch (err) {
      return rejectWithValue(err.message || "Login failed.");
    }
  },
);

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (email, { rejectWithValue }) => {
    try {
      const { data } = await authAPI.forgotPassword(email);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Request failed.");
    }
  },
);

export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await authAPI.verifyOtp(payload);
      return data; // { success, resetToken }
    } catch (err) {
      return rejectWithValue(err.message || "OTP verification failed.");
    }
  },
);

export const resendOtp = createAsyncThunk(
  "auth/resendOtp",
  async (email, { rejectWithValue }) => {
    try {
      const { data } = await authAPI.resendOtp(email);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Could not resend OTP.");
    }
  },
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await authAPI.resetPassword(payload);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Password reset failed.");
    }
  },
);

export const logoutAdmin = createAsyncThunk("auth/logout", async () => {
  // No backend logout endpoint needed for token-based auth
  // Just clear local state
  localStorage.removeItem("fintch_token");
});

// ── Initial State ─────────────────────────────────────────────────

const storedToken = localStorage.getItem("fintch_token");

const initialState = {
  admin: null,
  token: storedToken || null,
  isAuthenticated: !!storedToken,
  loading: false,
  error: null,
  // Multi-step auth flow
  flowEmail: null,
  otpVerified: false,
  resetToken: null,
};

// ── Slice ─────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    refreshTokenSuccess(state, action) {
      state.token = action.payload;
      localStorage.setItem("fintch_token", action.payload);
    },
    logout(state) {
      state.admin = null;
      state.token = null;
      state.isAuthenticated = false;
      state.flowEmail = null;
      state.otpVerified = false;
      state.resetToken = null;
      localStorage.removeItem("fintch_token");
    },
    setFlowEmail(state, action) {
      state.flowEmail = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.admin = action.payload.admin; // { id, fullName, email, role }
        state.isAuthenticated = true;
        localStorage.setItem("fintch_token", action.payload.token);
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Forgot password
    builder
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Verify OTP
    builder
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.otpVerified = true;
        state.resetToken = action.payload.resetToken || null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Resend OTP
    builder
      .addCase(resendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resendOtp.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(resendOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Reset password
    builder
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.loading = false;
        state.otpVerified = false;
        state.resetToken = null;
        state.flowEmail = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Logout
    builder.addCase(logoutAdmin.fulfilled, (state) => {
      state.admin = null;
      state.token = null;
      state.isAuthenticated = false;
    });
  },
});

export const { clearError, refreshTokenSuccess, logout, setFlowEmail } =
  authSlice.actions;

// ── Selectors ─────────────────────────────────────────────────────
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAdmin = (state) => state.auth.admin;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;
export const selectFlowEmail = (state) => state.auth.flowEmail;
export const selectOtpVerified = (state) => state.auth.otpVerified;
export const selectResetToken = (state) => state.auth.resetToken;

export default authSlice.reducer;
