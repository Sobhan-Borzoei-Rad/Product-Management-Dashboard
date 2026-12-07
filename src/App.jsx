import { useState } from 'react';
import './App.css'
import Header from './components/Header/Header'
import ProductForm from './components/ProductForm/ProductForm'
import ProductList from './components/ProductList/ProductList'

function App() {
  const [products, setProducts] = useState([
        {id: 1, name: "Laptop", price: 1200, category: "Electronics", inStock: true},
        {id: 2, name: "Mouse", price: 50, category: "Electronics", inStock: false},
        {id: 3, name: "Keyboard", price: 80, category: "Electronics", inStock: true},
        {id: 4, name: "Monitor", price: 300, category: "Electronics", inStock: true},
        {id: 5, name: "Headphones", price: 100, category: "Accessories", inStock: false},
  ]);

  function addProduct(newProduct) {
    setProducts(prev => [
        ...prev,
        {
            ...newProduct,
            id: Math.max(0, ...prev.map(product => product.id)) + 1
        }
    ]);
}

function deleteProduct(id) {
    setProducts(prev =>
        prev.filter(product => product.id !== id)
    );
}

function updateProduct(id, updatedData) {
    setProducts(prev =>
        prev.map(product =>
            product.id === id
                ? { ...product, ...updatedData }
                : product
        )
    );
}
  return (
  <div className="app">
    <Header />

    <main className="dashboard">
      <ProductList
        products={products}
        onDeleteProduct={deleteProduct}
        onUpdateProduct={updateProduct}
      />

      <ProductForm onAddProduct={addProduct} />
    </main>
  </div>
);
}

export default App
