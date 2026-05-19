import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";

import Cart from "./pages/Cart";

import { useSelector } from "react-redux";

function App() {
  

  return (
    <div>
      {/* Navbar */}

      <div >
        <h2>Mini E-Commerce</h2>

        <nav>
          <Link to="/Home">Home</Link>

          <Link to="/cart">Cart</Link>
        </nav>
      </div>

      {/* Routes */}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;

// import React from 'react'
// import Counter from './components/counter'

// const App = () => {
//   return (
//     <div>
//       <h1>Welcome to react redux tutorial</h1>
//       <Counter />

//     </div>
//   )
// }

// export default App
