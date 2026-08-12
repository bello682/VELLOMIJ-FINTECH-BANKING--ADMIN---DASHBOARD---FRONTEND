import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/Authslice ";
import dashboardReducer from "./slices/Dashboardslice ";
import customersReducer from "./slices/Customersslice ";
import kycReducer from "./slices/Kycslice ";
import transactionsReducer from "./slices/Transactionsslice ";
import notificationsReducer from "./slices/Notificationsslice ";
import supportReducer from "./slices/Supportslice ";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    customers: customersReducer,
    kyc: kycReducer,
    transactions: transactionsReducer,
    notifications: notificationsReducer,
    support: supportReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types (dates from API)
        ignoredActions: ["auth/loginSuccess"],
      },
    }),
  devTools: import.meta.env.DEV,
});
