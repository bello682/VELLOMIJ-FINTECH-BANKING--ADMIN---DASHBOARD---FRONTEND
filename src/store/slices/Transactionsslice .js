import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { transactionsAPI } from "../../hooks/Endpoints ";

export const fetchTransactions = createAsyncThunk(
  "transactions/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await transactionsAPI.getAll(params);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch transactions.");
    }
  },
);

export const reverseTransaction = createAsyncThunk(
  "transactions/reverse",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await transactionsAPI.reverse(id);
      return { id, ...data };
    } catch (err) {
      return rejectWithValue(err.message || "Reversal failed.");
    }
  },
);

const transactionsSlice = createSlice({
  name: "transactions",
  initialState: {
    list: [],
    pagination: null,
    loading: false,
    actionLoading: false,
    error: null,
    filters: {
      dateFrom: "",
      dateTo: "",
      type: "",
      status: "",
      page: 1,
    },
  },
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload, page: 1 };
    },
    setPage(state, action) {
      state.filters.page = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data || action.payload.transactions || [];
        state.pagination = action.payload.pagination || null;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(reverseTransaction.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(reverseTransaction.fulfilled, (state, action) => {
        state.actionLoading = false;
        const tx = state.list.find((t) => t.id === action.payload.id);
        if (tx) tx.status = "REVERSED";
      })
      .addCase(reverseTransaction.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilters, setPage, clearError } = transactionsSlice.actions;

export const selectTransactions = (state) => state.transactions.list;
export const selectTransactionsPaging = (state) =>
  state.transactions.pagination;
export const selectTransactionsLoading = (state) => state.transactions.loading;
export const selectTransactionsError = (state) => state.transactions.error;
export const selectTransactionFilters = (state) => state.transactions.filters;

export default transactionsSlice.reducer;
