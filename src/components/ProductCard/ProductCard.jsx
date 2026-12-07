import { useState } from "react";
import "./ProductCard.css";

function ProductCard({ product, onDeleteProduct, onUpdateProduct }) {
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: product.name,
        price: product.price,
        category: product.category,
        inStock: product.inStock,
    });

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    }

    function handleSave() {
        if (!formData.name.trim() || !formData.category.trim() || formData.price === "") {
            return;
        }

        onUpdateProduct(product.id, {
            ...formData,
            name: formData.name.trim(),
            category: formData.category.trim(),
            price: Number(formData.price)
        });

        setIsEditing(false);
    }

   
return (
    <div className="product-card">
        {isEditing ? (
            <div className="edit-form">
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Product Name"
                />

                <input
                    name="price"
                    type="number"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Price"
                />

                <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Category"
                />

                <label>
                    <input
                        type="checkbox"
                        name="inStock"
                        checked={formData.inStock}
                        onChange={handleChange}
                    />
                    In Stock
                </label>

                <button onClick={handleSave}>
                    Save
                </button>

                <button onClick={() => setIsEditing(false)}>
                    Cancel
                </button>
            </div>
        ) : (
            <>
                <div className="product-card-header">
                    <h2>{product.name}</h2>

                    <span className={product.inStock ? "stock available" : "stock unavailable"}>
                        {product.inStock ? "Available" : "Out of Stock"}
                    </span>
                </div>

                <p className="product-price">${product.price}</p>
                <p className="product-category">{product.category}</p>
                <p className="product-id">Product ID: {product.id}</p>

                <div className="product-actions">
                    <button
                        className="edit-btn"
                        onClick={() => setIsEditing(true)}
                    >
                        Edit
                    </button>

                    <button
                        className="delete-btn"
                        onClick={() => onDeleteProduct(product.id)}
                    >
                        Delete
                    </button>
                </div>
            </>
        )}
    </div>
);

}

export default ProductCard;