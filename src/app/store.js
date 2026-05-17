import { configureStore } from "@reduxjs/toolkit";
import { todoSlice } from "../SliceReducer/TodoSlice";

 export const store = configureStore({
  reducer: todoSlice.reducer,
});
