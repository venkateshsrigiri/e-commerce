import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <div className="hero">
        <div className="hero-text">
          <p className="hero-tag">✦ New Arrivals 2025</p>
          <h1>Shop the Best.<br />Feel the Difference.</h1>
          <p className="hero-sub">Premium products handpicked for you — from gadgets to fashion, all in one place.</p>
          <Link to="/products">
            <button className="hero-btn">Shop Now →</button>
          </Link>
        </div>
        <div className="hero-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80"
            alt="shopping"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat"><strong>6+</strong><span>Products</span></div>
        <div className="stat"><strong>Free</strong><span>Shipping over $100</span></div>
        <div className="stat"><strong>24/7</strong><span>Support</span></div>
        <div className="stat"><strong>100%</strong><span>Satisfaction</span></div>
      </div>

      {/* Featured */}
      <div className="section-header">
        <h2 className="section-title">Featured Products</h2>
        <Link to="/products" className="view-all">View All →</Link>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Promo Banner */}
      <div className="promo-banner">
        <div className="promo-text">
          <h2>Get 20% Off Your First Order</h2>
          <p>Use code <strong>FIRST20</strong> at checkout. Limited time offer.</p>
          <Link to="/products"><button className="hero-btn">Shop Now</button></Link>
        </div>
      </div>
    </>
  );
}

export default Home;
