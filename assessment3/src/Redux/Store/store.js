import { configureStore } from "@reduxjs/toolkit";
import matrixReducer from "../reduxSlice/matrixSlice";

export const store = configureStore({
  reducer: {
    matrix: matrixReducer,
  },
});
