import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {
    addItem: (state, action) => {
      const { id, title, price } = action.payload;

      const product = state.find((product) => product.id === action.payload.id);

      if (product) product.qty += 1;
      else
        state.push({
          id,
          title,
          price,
          qty: 1,
        });
    },

    // we can use a prepare callback to customize the value of the payload if we need to
    // addItem: {
    //   reducer: (state, action) => {
    //     const product = state.find(
    //       (product) => product.title === action.payload.title,
    //     );

    //     product ? (product.qty += 1) : state.push(action.payload);
    //   },
    //   prepare: (item) => {
    //     return {
    //       payload: {
    //         ...item,
    //         id: crypto.randomUUID(),
    //         qty: 1,
    //       },
    //     };
    //   },
    // },

    removeItem(state, action) {
      return state.filter((item) => item.id !== action.payload);
    },

    // MUTATING STYLE
    increaseQty: (state, action) => {
      const item = state.find((item) => item.id === action.payload);

      if (item) item.qty++;
    },

    // NON MUTATING STYLE
    // increaseQty: (state, action) => {
    //   return state.map((item) =>
    //     item.id === action.payload ? { ...item, qty: item.qty + 1 } : item,
    //   );
    // },

    decreaseQty: (state, action) => {
      return state
        .map((item) =>
          item.id === action.payload ? { ...item, qty: item.qty - 1 } : item,
        )
        .filter((item) => item.qty > 0);
    },
  },

  selectors: {
    selectTotalItems: function (state) {
      return state.reduce((sum, item) => sum + item.qty, 0);
    },
    selectTotalPrice: (state) =>
      state.reduce((sum, item) => sum + item.price * item.qty, 0),
  },
});

export const { addItem, removeItem, increaseQty, decreaseQty } =
  cartSlice.actions;

export const { selectTotalItems, selectTotalPrice } = cartSlice.selectors;

export default cartSlice.reducer;
