import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { adminAPI } from "../../hooks/Endpoints ";

export const searchCustomers = createAsyncThunk(
  "customers/search",
  async ({ query, page = 1 }, { rejectWithValue }) => {
    try {
      const { data } = await adminAPI.searchUsers(query, page);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Search failed.");
    }
  },
);

export const toggleFreezeUser = createAsyncThunk(
  "customers/freeze",
  async (userId, { rejectWithValue }) => {
    try {
      const { data } = await adminAPI.freezeUser(userId);
      return { userId, isFrozen: data.isFrozen };
    } catch (err) {
      return rejectWithValue(err.message || "Could not update user status.");
    }
  },
);

export const updateLimit = createAsyncThunk(
  "customers/updateLimit",
  async ({ userId, limit }, { rejectWithValue }) => {
    try {
      await adminAPI.updateUserLimit(userId, limit);
      return { userId, limit };
    } catch (err) {
      return rejectWithValue(err.message || "Could not update limit.");
    }
  },
);

export const promoteToAdmin = createAsyncThunk(
  "customers/makeAdmin",
  async (email, { rejectWithValue }) => {
    try {
      const { data } = await adminAPI.makeUserAdmin(email);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Could not promote user.");
    }
  },
);

const customersSlice = createSlice({
  name: "customers",
  initialState: {
    list: [],
    pagination: null,
    loading: false,
    actionLoading: false,
    error: null,
    query: "",
    page: 1,
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Search
    builder
      .addCase(searchCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(searchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Freeze toggle — optimistic update
    builder
      .addCase(toggleFreezeUser.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(toggleFreezeUser.fulfilled, (state, action) => {
        state.actionLoading = false;
        const user = state.list.find((u) => u.id === action.payload.userId);
        if (user) user.isFrozen = action.payload.isFrozen;
      })
      .addCase(toggleFreezeUser.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });

    // Update limit — optimistic update
    builder
      .addCase(updateLimit.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(updateLimit.fulfilled, (state, action) => {
        state.actionLoading = false;
        const user = state.list.find((u) => u.id === action.payload.userId);
        if (user?.bankInfo)
          user.bankInfo.dailyTransferLimit = action.payload.limit;
      })
      .addCase(updateLimit.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });

    // Promote to admin
    builder
      .addCase(promoteToAdmin.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(promoteToAdmin.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(promoteToAdmin.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setQuery, setPage, clearError } = customersSlice.actions;

export const selectCustomers = (state) => state.customers.list;
export const selectCustomersPaging = (state) => state.customers.pagination;
export const selectCustomersLoading = (state) => state.customers.loading;
export const selectCustomersActionLoading = (state) =>
  state.customers.actionLoading;
export const selectCustomersError = (state) => state.customers.error;

export default customersSlice.reducer;
