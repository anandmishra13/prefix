import { configureStore } from "@reduxjs/toolkit";
import ordersReducer from "@/features/orders/orderSlice";
import cfcoReducer from "@/features/cfco/cfcoSlice";
import historyReducer from "@/features/history/historySlice";

export const store = configureStore({
  reducer: {
    orders: ordersReducer,
    cfco: cfcoReducer,
    history: historyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
