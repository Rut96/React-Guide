import type ProductModel from '../../../models/ProductModel'
import { productService } from '../../../services/ProductService'
import './ProductCard.css'

// Props interface for ProductCard component
interface ProductCardProps {
    productCard: ProductModel                      // Product data to display
    isDelete?: boolean                             // Optional: whether to show delete button
    onDelete?(deletedProduct: ProductModel): void // Optional: callback function when product is deleted
}

// Component to display star rating visually (Added be Clode AI)
const StarRating = ({ rating }: { rating: number }) => {
    const stars = []
    const fullStars = Math.floor(rating)        
    const hasHalfStar = rating % 1 !== 0       

    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        stars.push(<span key={i} className="star star-full">★</span>)
    }

    // Add half star if needed
    if (hasHalfStar) {
        stars.push(<span key="half" className="star star-half">☆</span>)
    }

    // Add empty stars to total 5 stars
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
        stars.push(<span key={`empty-${i}`} className="star star-empty">☆</span>)
    }

    return <div className="star-rating">{stars}</div>
}

// Main ProductCard component - displays product information in card format
export default function ProductCard(props: ProductCardProps) {
    // Destructure props for easier access
    const { productCard, isDelete, onDelete } = props

    // Handle delete button click
    const handleDelete = async () => {
        try {
            // Call API to delete product
            const deletedProduct = await productService.deleteProduct(productCard.id)
            // Call parent component's callback if provided
            // Using optional chaining (?.) since onDelete is optional
            onDelete?.(deletedProduct); 
            console.log('Product deleted:', deletedProduct);

        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    return (
        <article className="product-card">
            <div className="product-image-container">
                <img
                    src={productCard.images[0]}
                    alt={productCard.title}
                    className="product-image"
                    loading="lazy"
                />
                <div className="product-category-badge">
                    {productCard.category}
                </div>
            </div>

            <div className="product-content">
                <div className="product-header">
                    <h3 className="product-title">{productCard.title}</h3>
                    <div className="product-rating">
                        <StarRating rating={productCard.rating} />
                        <span className="rating-value">({productCard.rating})</span>
                    </div>
                </div>

                <p className="product-description">{productCard.description}</p>

                <div className="product-footer">
                    <div className="product-price-container">
                        {/* Format price to 2 decimal places */}
                        <span className="product-price">${productCard.price.toFixed(2)}</span>
                        {/* Conditional rendering for stock status */}
                        <span className="product-stock">
                            {productCard.stock > 0 ? `${productCard.stock} in stock` : 'Out of stock'}
                        </span>
                    </div>

                    {/* Disable button when out of stock */}
                    <button className="view-details-button" disabled={productCard.stock === 0} >
                        View Details
                    </button>

                    {/* Conditionally render delete button based on isDelete prop */}
                    {isDelete && (
                        <button className="delete-button" onClick={handleDelete} >
                            Delete
                        </button>
                    )}
                </div>
            </div>
        </article>
    )
}
