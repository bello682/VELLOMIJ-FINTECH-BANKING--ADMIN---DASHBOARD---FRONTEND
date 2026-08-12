import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { adminAPI } from "../../hooks/Endpoints ";

export const fetchPendingKYCs = createAsyncThunk(
  "kyc/fetchPending",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await adminAPI.getPendingKYCs();
      return data.data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch KYC requests.");
    }
  },
);

export const updateKYCStatus = createAsyncThunk(
  "kyc/updateStatus",
  async ({ kycId, status, reason }, { rejectWithValue }) => {
    try {
      const { data } = await adminAPI.updateKycStatus({
        kycId,
        status,
        reason,
      });
      return { kycId, status };
    } catch (err) {
      return rejectWithValue(err.message || "KYC update failed.");
    }
  },
);

const kycSlice = createSlice({
  name: "kyc",
  initialState: {
    pendingList: [],
    loading: false,
    actionLoading: false,
    error: null,
  },
  reducers: {
    clearKycError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPendingKYCs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingKYCs.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingList = action.payload;
      })
      .addCase(fetchPendingKYCs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(updateKYCStatus.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
      })
      .addCase(updateKYCStatus.fulfilled, (state, action) => {
        state.actionLoading = false;
        // Remove from pending list on approve or reject
        state.pendingList = state.pendingList.filter(
          (k) => k.id !== action.payload.kycId,
        );
      })
      .addCase(updateKYCStatus.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearKycError } = kycSlice.actions;

export const selectPendingKYCs = (state) => state.kyc.pendingList;
export const selectKycLoading = (state) => state.kyc.loading;
export const selectKycActionLoading = (state) => state.kyc.actionLoading;
export const selectKycError = (state) => state.kyc.error;

export default kycSlice.reducer;
