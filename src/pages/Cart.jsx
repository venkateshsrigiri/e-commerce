import Navbar from "../components/Navbar";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Navbar />

      <div className="cart-page">
        <h1 className="cart-title">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/products">
              <button className="cart-shop-btn">Browse Products</button>
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Items */}
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image + "?w=160&q=80"} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="cart-item-price">${item.price}</p>
                    <p className="cart-item-qty">Qty: {item.quantity}</p>
                    <p className="cart-item-sub">Subtotal: <strong>${item.price * item.quantity}</strong></p>
                  </div>
                  <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>
                    ✕ Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                <span>${total}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{total >= 100 ? "Free" : "$9.99"}</span>
              </div>
              <div className="summary-divider" />
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${total >= 100 ? total : (total + 9.99).toFixed(2)}</span>
              </div>
              {total < 100 && (
                <p className="free-ship-note">Add ${(100 - total).toFixed(2)} more for free shipping!</p>
              )}
              <button className="checkout-btn">Proceed to Checkout</button>
              <Link to="/products" className="continue-link">← Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
