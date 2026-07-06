import { useMemo, useState } from "react";

function Checkout({ cart, setCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  // total price
  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
  }, [cart]);

  // place order
  const handleOrder = () => {
    if (cart.length === 0) return;

    setOrderPlaced(true);
    setCart([]); // clear cart after order
  };

  if (orderPlaced) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>🎉 Order Placed Successfully!</h1>
        <p>Thank you for shopping with us.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧾 Checkout</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h4>{item.name}</h4>
              <p>Price: ${item.price}</p>
              <p>Qty: {item.qty}</p>
            </div>
          ))}

          <hr />

          <h2>Total: ${total}</h2>

          <h3>💳 Payment Method</h3>
          <p>Cash on Delivery (Demo)</p>

          <button
            onClick={handleOrder}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;