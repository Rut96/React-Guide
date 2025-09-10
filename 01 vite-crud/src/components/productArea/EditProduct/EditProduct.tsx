import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import './EditProduct.css'
import type ProductModel from '../../../models/ProductModel';
import { productService } from '../../../services/ProductService';

// Component for editing existing products using React Hook Form
export default function EditProduct() {
    
    // React Hook Form setup with setValue for populating form with existing data
    const { register, handleSubmit, reset, setValue } = useForm<ProductModel>();
    // Hook for programmatic navigation
    const navigate = useNavigate();
    // Extract product ID from URL parameters (e.g., /products/edit/123)
    const { id } = useParams();

    // Load existing product data when component mounts or ID changes
    useEffect(() => {
        if (id) {
            loadProduct(+id); // Convert string ID to number with unary plus operator
        }
    }, [id]); // Re-run when ID changes

    // Load product data from API and populate form fields
    async function loadProduct(productId: number) {
        try {
            const product = await productService.getProductById(productId);
            // Use setValue to populate each form field with existing product data
            setValue('title', product.title);
            setValue('description', product.description);
            setValue('category', product.category);
            setValue('price', product.price);
            setValue('rating', product.rating);
            setValue('stock', product.stock);
        } catch (error) {
            console.error('Error loading product:', error);
        }
    }

    // Handle form submission for updating product
    async function onSubmit(data: ProductModel) {
        try {
            console.log('Updating:', data);
            
            // Only proceed if we have a valid ID
            if (id) {
                // Call API to update product with new data
                const updatedProduct = await productService.editProduct(+id, data);
                console.log('Updated:', updatedProduct);
            }
            
            // Clear form after successful update
            reset();
            // Navigate back to products list
            navigate('/products');
        } catch (error) {
            console.error('Error updating product:', error);
        }
    }

    return (
        <div className='EditProduct'>
            <h1>Edit Product</h1>
            {/* Form pre-populated with existing product data via setValue */}
            <form onSubmit={handleSubmit(onSubmit)} className='edit-product-form'>
                {/* Form inputs will be populated with existing data when loadProduct runs */}
                <input 
                    type="text" 
                    placeholder='Product Title' 
                    {...register('title', { required: true })}
                />
                <input 
                    type="text" 
                    placeholder='Product Description' 
                    {...register('description', { required: true })}
                />
                <input 
                    type="text" 
                    placeholder='Category' 
                    {...register('category', { required: true })}
                />
                <input 
                    type="number" 
                    step="0.01" 
                    placeholder='Price' 
                    {...register('price', { required: true, valueAsNumber: true })}
                />
                <input 
                    type="number" 
                    step="0.1" 
                    min="0" 
                    max="5" 
                    placeholder='Rating' 
                    {...register('rating', { required: true, valueAsNumber: true })}
                />
                <input 
                    type="number" 
                    placeholder='Stock' 
                    {...register('stock', { required: true, valueAsNumber: true })}
                />
                <div className="form-buttons">
                    {/* Cancel button - navigate back without saving changes */}
                    <button type="button" onClick={() => navigate('/products')} className='back-btn'>
                        Back
                    </button>
                    {/* Submit button - save changes and return to products list */}
                    <button type="submit" className='edit-product-btn'>
                        Update Product
                    </button>
                </div>
            </form>
        </div>
    )
}
