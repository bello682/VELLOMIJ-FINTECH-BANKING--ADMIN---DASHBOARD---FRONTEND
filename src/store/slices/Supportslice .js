import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { adminAPI } from "../../hooks/Endpoints ";

// ── Thunks ───────────────────────────────────────────────────────

export const fetchTickets = createAsyncThunk(
  "support/fetchTickets",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await adminAPI.getTickets(params);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch tickets.");
    }
  },
);

export const sendTicketReply = createAsyncThunk(
  "support/reply",
  async ({ ticketId, message }, { rejectWithValue }) => {
    try {
      const { data } = await adminAPI.replyToTicket(ticketId, message);
      return { ticketId, ...data.data };
    } catch (err) {
      return rejectWithValue(err.message || "Could not send reply.");
    }
  },
);

export const changeTicketStatus = createAsyncThunk(
  "support/changeStatus",
  async ({ ticketId, status }, { rejectWithValue }) => {
    try {
      await adminAPI.updateTicketStatus(ticketId, status);
      return { ticketId, status };
    } catch (err) {
      return rejectWithValue(err.message || "Could not update status.");
    }
  },
);

// ── Slice ─────────────────────────────────────────────────────────

const supportSlice = createSlice({
  name: "support",
  initialState: {
    tickets: [],
    pagination: null,
    loading: false,
    actionLoading: false,
    error: null,
    filters: {
      status: "",
      priority: "",
      page: 1,
    },
  },
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.loading = false;
        state.tickets = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Reply — optimistic update
    builder
      .addCase(sendTicketReply.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(sendTicketReply.fulfilled, (state, action) => {
        state.actionLoading = false;
        const t = state.tickets.find((t) => t.id === action.payload.ticketId);
        if (t) {
          t.adminReply = action.payload.adminReply;
          t.status = action.payload.status || "PENDING";
        }
      })
      .addCase(sendTicketReply.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });

    // Status change — optimistic update
    builder
      .addCase(changeTicketStatus.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(changeTicketStatus.fulfilled, (state, action) => {
        state.actionLoading = false;
        const t = state.tickets.find((t) => t.id === action.payload.ticketId);
        if (t) t.status = action.payload.status;
      })
      .addCase(changeTicketStatus.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilters, clearError } = supportSlice.actions;

export const selectTickets = (state) => state.support.tickets;
export const selectTicketsPagination = (state) => state.support.pagination;
export const selectSupportLoading = (state) => state.support.loading;
export const selectSupportActionLoading = (state) =>
  state.support.actionLoading;
export const selectSupportError = (state) => state.support.error;
export const selectSupportFilters = (state) => state.support.filters;

export default supportSlice.reducer;
