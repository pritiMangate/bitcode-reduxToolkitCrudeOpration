import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: [
    { id: 1, name: "laptop", price: 40000 },
    { id: 2, name: "smartphones", price: 30000 },
    { id: 3, name: "tab", price: 250000 },
  ],
  cart: [],
};

const cartSlice = createSlice({
    name:'cart',
    initialState,

    reducers:{
        addToCart:(state,action)=>{
            state.cart.push(action.payload);

        },

        removeToCart:(state,action)=>{
            state.cart=state.cart.filter(item=>item.id !== action)
        },

        clearCart:(state)=>{
            state.cart =[];
        }
    }
});
 export const{addToCart,removeToCart,clearCart}=cartSlice.actions
 export default cartSlice.reducer