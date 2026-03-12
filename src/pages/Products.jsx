import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import "./Products.css";

function Products() {
  return (
    <>
      <Navbar />

      <div className="products-page">
        <div className="products-page-header">
          <h1>All Products</h1>
          <p>{products.length} items available</p>
        </div>

        <div className="products-page-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;
