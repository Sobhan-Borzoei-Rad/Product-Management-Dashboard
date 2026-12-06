
import ProductCard from "../ProductCard/ProductCard";
import "./ProductList.css";

function ProductList({ products, onDeleteProduct, onUpdateProduct }) {
    return (
        <div className="product-list">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDeleteProduct={onDeleteProduct}
                    onUpdateProduct={onUpdateProduct}
                />
            ))}
        </div>
    );
}

export default ProductList;
