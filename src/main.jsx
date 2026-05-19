import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import "./App.css";


import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import { store } from "./app/store";
import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
     <App />
    </BrowserRouter>     
    
    
  </Provider>
);














// import { configureStore } from "@reduxjs/toolkit";

// import productReducer from "../features/productSlice";

// import cartReducer from "../features/cartSlice";

// export const store = configureStore({
//   reducer: {
//     products: productReducer,
//     cart: cartReducer,
//   },
// });








// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { store } from './app/store/index.jsx'
// import { Provider } from 'react-redux'

// createRoot(document.getElementById('root')).render(
//   <Provider store={store}>
//     <App/>
//   </Provider>,
// )
