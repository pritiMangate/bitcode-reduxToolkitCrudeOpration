import { useSelector } from "react-redux";

function Cart() {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  // Total Price

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h2>Cart Page</h2>

      {cartItems.length === 0 ? (
        <h3>Cart Is Empty</h3>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              className="cart-card"
              key={item.id}
            >
              <h3>{item.title}</h3>

              <p>Price: $ {item.price}</p>

              <p>
                Quantity: {item.quantity}
              </p>

              <p>
                Total: $
                {item.price * item.quantity}
              </p>
            </div>
          ))}

          <h2>
            Grand Total: $ {total}
          </h2>
        </>
      )}
    </div>
  );
}

export default Cart;