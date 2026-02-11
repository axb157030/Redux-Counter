import { configureStore } from "@reduxjs/toolkit";
import countersSliceReducer from "./countersSlice";

export const store = configureStore({
  reducer: {
    counters: countersSliceReducer,
  },
});
