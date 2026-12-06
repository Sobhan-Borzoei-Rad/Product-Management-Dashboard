import { useState } from "react";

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
        <div>
            {isEditing ? (
                <>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Product Name"
                    />

                    <input
                        name="price"
                        type="number"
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

                    <button onClick={handleSave}>Save</button>

                    <button onClick={() => setIsEditing(false)}>
                        Cancel
                    </button>
                </>
            ) : (
                <>
                    <h2>{product.name}</h2>
                    <p>Price: ${product.price}</p>
                    <p>Category: {product.category}</p>
                    <p>{product.inStock ? "Available" : "Out of Stock"}</p>
                    <p>ID: {product.id}</p>

                    <button onClick={() => setIsEditing(true)}>
                        Edit
                    </button>

                    <button onClick={() => onDeleteProduct(product.id)}>
                        Delete
                    </button>
                </>
            )}
        </div>
    );
}

export default ProductCard;