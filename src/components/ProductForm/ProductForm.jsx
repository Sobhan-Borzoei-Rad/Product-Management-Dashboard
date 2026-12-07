import { useState } from "react";
import './ProductForm.css';

function ProductForm({ onAddProduct }) {
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        inStock: false,
    });

    function handleSubmit(event) {
        event.preventDefault();

        onAddProduct({
            name: formData.name.trim(),
            price: Number(formData.price),
            category: formData.category.trim(),
            inStock: formData.inStock
        });

        setFormData({
            name: '',
            price: '',
            category: '',
            inStock: false
        });
    }

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <h2>Add New Product</h2>

            <div className="form-fields">
                <div className="form-group">
                    <label htmlFor="name">Product Name</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Enter product name"
                        value={formData.name}
                        onChange={event =>
                            setFormData(prev => ({
                                ...prev,
                                name: event.target.value
                            }))
                        }
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="price">Price ($)</label>
                    <input
                        id="price"
                        type="number"
                        min="0"
                        placeholder="Enter price"
                        value={formData.price}
                        onChange={event =>
                            setFormData(prev => ({
                                ...prev,
                                price: event.target.value
                            }))
                        }
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <input
                        id="category"
                        type="text"
                        placeholder="Enter category"
                        value={formData.category}
                        onChange={event =>
                            setFormData(prev => ({
                                ...prev,
                                category: event.target.value
                            }))
                        }
                        required
                    />
                </div>

                <label className="stock-checkbox">
                    <input
                        type="checkbox"
                        checked={formData.inStock}
                        onChange={event =>
                            setFormData(prev => ({
                                ...prev,
                                inStock: event.target.checked
                            }))
                        }
                    />
                    Available in stock
                </label>
            </div>

            <button className="add-product-btn" type="submit">
                + Add Product
            </button>
        </form>
    );
}

export default ProductForm;