import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "products",

  initialState: {
    categories: [],
    products: [],
  },

  reducers: {
    setCategories: (state, action) => {
      state.categories = action.payload;
    },

    setProducts: (state, action) => {
      state.products = action.payload;
    },
  },
});

export const {
  setCategories,
  setProducts,
} = productSlice.actions;

export default productSlice.reducer;