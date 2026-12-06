import { useState } from "react";
import './ProductForm.css';

function ProductForm({onAddProduct}) {
    const [formData,setFormData] = useState({
        name: "",
        price: "",
        category: "",
        inStock: false,
    });

    function handleSubmit(event) {
        event.preventDefault();

        console.log(formData);

        onAddProduct({
            name: formData.name,
            price: Number(formData.price),
            category: formData.category,
            inStock: formData.inStock
        })

        setFormData({
            name: '',
            price: '',
            category: '',
            inStock: false
        }); 
    }

    return(
        <form className="product-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input 
                id="name"
                type="text"
                value={formData.name}
                onChange={(event) => setFormData(prev => ({...prev,name: event.target.value}))}    
            />
            <br />
            <label htmlFor="price">Price:</label>
            <input 
                id="price"
                type="number"
                value={formData.price}
                onChange={(event) => setFormData(prev => ({...prev,price: event.target.value}))}    
            />
            <br />
            <label htmlFor="category">Category:</label>
            <input 
                id="category"
                type="text"
                value={formData.category}
                onChange={(event) => setFormData(prev => ({...prev,category: event.target.value}))}    
            />
            <br />
            <label htmlFor="inStock">In Stock:</label>
            <input 
                id="inStock"
                type="checkbox"
                checked={formData.inStock}
                onChange={(event) => setFormData(prev => ({...prev,inStock: event.target.checked}))}    
            />

            <button type="submit">Add Product</button>
        </form>
    );
}

export default ProductForm;