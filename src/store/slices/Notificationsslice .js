import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { notificationsAPI } from "../../hooks/Endpoints ";

export const fetchNotifications = createAsyncThunk(
  "notifications/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await notificationsAPI.getAll();
      return data.data || data.notifications || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const markNotificationRead = createAsyncThunk(
  "notifications/markRead",
  async (id, { rejectWithValue }) => {
    try {
      await notificationsAPI.markRead(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const markAllNotificationsRead = createAsyncThunk(
  "notifications/markAllRead",
  async (_, { rejectWithValue }) => {
    try {
      await notificationsAPI.markAllRead();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder.addCase(markNotificationRead.fulfilled, (state, action) => {
      const n = state.list.find((n) => n.id === action.payload);
      if (n) n.isRead = true;
    });

    builder.addCase(markAllNotificationsRead.fulfilled, (state) => {
      state.list.forEach((n) => {
        n.isRead = true;
      });
    });
  },
});

export const selectNotifications = (state) => state.notifications.list;
export const selectUnreadCount = (state) =>
  state.notifications.list.filter((n) => !n.isRead).length;
export const selectNotificationsLoading = (state) =>
  state.notifications.loading;

export default notificationsSlice.reducer;
