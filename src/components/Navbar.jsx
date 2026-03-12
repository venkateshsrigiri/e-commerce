import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const [dark, setDark] = useState(false);
  const { cart } = useContext(CartContext);
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const toggleDark = () => {
    document.body.classList.toggle("dark-mode");
    setDark(!dark);
  };

  return (
    <nav className="navbar">
      <h2>MyShop</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li>
          <Link to="/cart" className="cart-link">
            Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>
        </li>
        <li>
          <button className="dark-toggle" onClick={toggleDark}>
            {dark ? "☀ Light" : "☾ Dark"}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
