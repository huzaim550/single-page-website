import { useLocation } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const { state } = useLocation();
  const cart = state?.cart || [];

  
  return (
  <div className="checkout-page">
    <div className="checkout-card">
      <h2>Items In Cart</h2>
      <div className="item-box">
        {cart.map((item, index) => (
          <div key={index}>
            <p>{item.name}</p>
            <p>{item.size} · {item.color}</p>
            <p>Qty: {item.quantity}</p>
            <p>Rs. {item.price * item.quantity}</p>
          </div>
        ))}
      </div>
      <h3>Total: Rs. {cart.reduce((s, i) => s + i.price * i.quantity, 0)}</h3>
    <button>Place order</button>
    </div>

  </div>
);
}

export default Checkout;