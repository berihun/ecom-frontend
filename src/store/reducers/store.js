import { configureStore } from "@reduxjs/toolkit";
import { produceReducer } from "./ProductReducer";
import { errorReducer } from "./errorReducer";
import { cartReducer } from "./cartReducer";

const cartItems = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];

const initialState = {
  carts: { cart: cartItems },
};

export const store = configureStore({
  reducer: {
    products: produceReducer,
    errors: errorReducer,
    carts: cartReducer,
  },
  preloadedState: initialState,
});

export default store;
