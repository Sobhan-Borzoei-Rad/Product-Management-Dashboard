import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductList.css";

function ProductList({ products, onDeleteProduct, onUpdateProduct }) {
    const [searchTerm,setSearchTerm] = useState('');
    const [selectedCategory,setSelectedCategory] = useState('All');
    const [stockFilter,setStockFilter] = useState('All');

   const filteredProducts = products.filter(product =>
        product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) &&
            (selectedCategory === "All" || product.category === selectedCategory) &&
            (stockFilter === "All" || 
                stockFilter === "In Stock" && product.inStock || 
                stockFilter === "Out of Stock" && !product.inStock)
    );

    const totalProducts = products.length;
    const inStockProducts = products.filter(
        product => product.inStock
    ).length
    const outOfStockProducts = products.filter(
        product => !product.inStock
    ).length
    const totalValue = products.reduce(
        (total, product) => {
            return total + product.price;
        },0
    );

return (
  <section className="product-list">
    <div className="stats-grid">
      <div className="stat-card">
        <span>Total Products</span>
        <h2>{totalProducts}</h2>
      </div>

      <div className="stat-card">
        <span>In Stock</span>
        <h2>{inStockProducts}</h2>
      </div>

      <div className="stat-card">
        <span>Out of Stock</span>
        <h2>{outOfStockProducts}</h2>
      </div>

      <div className="stat-card">
        <span>Total Value</span>
        <h2>${totalValue.toLocaleString()}</h2>
      </div>
    </div>

    <div className="filters">
      <input
        type="search"
        placeholder="Search products..."
        value={searchTerm}
        onChange={event => setSearchTerm(event.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={event => setSelectedCategory(event.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select
        value={stockFilter}
        onChange={event => setStockFilter(event.target.value)}
      >
        <option value="All">All Stock Status</option>
        <option value="In Stock">In Stock</option>
        <option value="Out of Stock">Out of Stock</option>
      </select>
    </div>

    <div className="product-grid">
      {filteredProducts.length === 0 ? (
        <p className="empty-message">No products found!</p>
      ) : (
        filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onDeleteProduct={onDeleteProduct}
            onUpdateProduct={onUpdateProduct}
          />
        ))
      )}
    </div>
  </section>
);
}

export default ProductList;
