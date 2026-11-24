import { configureStore } from "@reduxjs/toolkit";
import { produceReducer } from "./ProductReducer";
import { errorReducer } from "./errorReducer";

export const store = configureStore({
  reducer: {
    products: produceReducer,
    errors: errorReducer,
  },
  preloadedState: {},
});

export default store;
