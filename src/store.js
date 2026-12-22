import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice";
import userReducer from "./features/user/userSlice";
import productReducer from "./features/products/productsSlice";

function loadedState() {
  try {
    const savedState = localStorage.getItem("cartStore");
    if (savedState === null) return undefined;
    return JSON.parse(savedState);
  } catch {
    return undefined;
  }
}

function saveToLocalStorage(state) {
  localStorage.setItem("cartStore", JSON.stringify(state));
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    products: productReducer,
  },
  preloadedState: loadedState(),
});

store.subscribe(() => {
  saveToLocalStorage({
    cart: store.getState().cart,
    user: store.getState().user,
  });
});
