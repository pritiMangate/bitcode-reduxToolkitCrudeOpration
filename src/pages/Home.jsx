import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { setCategories, setProducts } from "../features/productSlice";

import { addToCart } from "../features/cartSlice";

function Home() {
  const dispatch = useDispatch();

  const { categories, products } = useSelector((state) => state.products);

  const [category, setCategory] = useState("");

  // Get Categories

  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then((res) => res.json())
      .then((data) => {
        dispatch(setCategories(data));
      });
  }, []);

  // Get Products

  useEffect(() => {
    if (category !== "") {
      fetch(`https://dummyjson.com/products/category/${category}`)
        .then((res) => res.json())
        .then((data) => {
          dispatch(setProducts(data.products));
        });
    }
  }, [category]);

  // Add To Cart

  const handleCart = async (product) => {
    dispatch(addToCart(product));

    // POST API

    await fetch("https://dummyjson.com/carts/add", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        userId: 1,

        products: [
          {
            id: product.id,
            quantity: 1,
          },
        ],
      }),
    });

    alert("Product Added");
  };

  return (
    <div className="container">
      {/* Dropdown */}

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category</option>

        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Product List */}

      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            {/* Product Image */}

            <img src={product.thumbnail} alt="" />

            {/* Product Name */}

            <h3>{product.title}</h3>

            {/* Product Price */}

            <h4>$ {product.price}</h4>

            {/* QR Code */}

            <img
              className="qr"
              src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${product.title}`}
              alt="qr"
            />

            {/* Button */}

            <button onClick={() => handleCart(product)}>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
