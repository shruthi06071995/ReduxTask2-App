import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, removeItem } from "../redux/action";

function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  return (
    <div>
      <h2>Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <p>Qty: {item.qty}</p>

          <button onClick={() => dispatch(removeFromCart(item.id))}>
            -
          </button>

          <button onClick={() => dispatch(removeItem(item.id))}>
            Remove
          </button>
        </div>
      ))}

      <hr />
      <h3>Subtotal: ₹{subtotal}</h3>
      <h3>GST (18%): ₹{gst}</h3>
      <h2>Total: ₹{total}</h2>

      <p>
        * Terms & Conditions:
        <br />
        - GST applied as per Indian tax rules.
        <br />
        - No return after 7 days.
        <br />
        - Delivery charges may apply.
      </p>
    </div>
  );
}

export default Cart;