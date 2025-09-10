import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import './AddProduct.css'
import type ProductModel from '../../../models/ProductModel';
import { productService } from '../../../services/ProductService';

// Component for adding new products using React Hook Form
export default function AddProduct() {
    // React Hook Form setup - provides form handling functionality
    const { register, handleSubmit, reset } = useForm<ProductModel>();
    // Hook for programmatic navigation
    const navigate = useNavigate();

    // Handle form submission
    async function onSubmit(data: ProductModel) {
        try {
            console.log('Submitting:', data);
            
            // Call API to create new product
            const newProduct = await productService.addProduct(data);
            console.log('Response:', newProduct);
            
            // Clear form after successful submission
            reset();
            // Navigate back to products list
            navigate('/products');
        } catch (error) {
            console.error('Error adding product:', error);
        }
    }

    return (
        <div className='AddProduct'>
            <h1>Add New Product</h1>
            {/* Form with React Hook Form integration */}
            <form onSubmit={handleSubmit(onSubmit)} className='add-product-form'>
                {/* Each input uses register() to connect with React Hook Form */}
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
                {/* valueAsNumber converts string input to number */}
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
                    {/* Cancel button - navigate back without saving */}
                    <button type="button" onClick={() => navigate('/products')} className='back-btn'>
                        Back
                    </button>
                    {/* Submit button - handleSubmit will call onSubmit */}
                    <button type="submit" className='add-product-btn'>
                        Add Product
                    </button>
                </div>
            </form>
        </div>
    )
}
