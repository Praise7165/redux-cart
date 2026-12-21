import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch(`https://dummyjson.com/products?limit=12`);

    if (!res.ok) throw new Error("Request failed");

    const data = await res.json();

    return data.products;
  },
);

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unknown Error";
      });
  },
});

export default productsSlice.reducer;

export const selectProductsStatus = (state) => state.products.status;

export const selectAllProducts = (state) => state.products.items;

export const selectProductsError = (state) => state.products.error;
