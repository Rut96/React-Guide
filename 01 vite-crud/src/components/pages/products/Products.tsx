import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type ProductModel from '../../../models/ProductModel';
import './Products.css'
import { productService } from '../../../services/ProductService';
import ProductCard from '../../productArea/ProductCard/ProductCard';
import SearchBar from '../../shared/SearchBar/SearchBar';
import SortBar from '../../shared/SortBar/SortBar';

// Products page component - displays all products with search and sort functionality
export default function Products() {

    // State for all products fetched from API
    const [products, setProducts] = useState<ProductModel[]>([]);
    // State for products after filtering/searching/sorting
    const [filteredProducts, setFilteredProducts] = useState<ProductModel[]>([]);

    // Load products when component mounts
    useEffect(() => {
        // IIFE (Immediately Invoked Function Expression) to handle async operations in useEffect
        // useEffect cannot be async directly, so we use this pattern
        (async () => {
            try {
                const fetchedProducts = await productService.getProducts();
                setProducts(fetchedProducts);         // Store original products
                setFilteredProducts(fetchedProducts); // Initialize filtered products with all products
            } catch (error) {
                console.log(error);
            }
        })();
    }, []);


    // Handle search using API search endpoint
    async function handleSearchService(searchTerm: string) {
        // If search term is empty, show all products
        if (!searchTerm.trim()) {
            setFilteredProducts(products);
            return;
        }

        try {
            // Call API search endpoint
            const searchResults = await productService.searchProducts(searchTerm);
            setFilteredProducts(searchResults);
        } catch (error) {
            console.error('Search failed:', error);
            setFilteredProducts([]); // Show no products if search fails
        }
    }

    // Alternative: Client-side search (commented out)
    // This would filter products locally instead of using API
    // function handleSearch(searchTerm: string) {
    //     const filtered = products.filter(product =>
    //         product.title.toLowerCase().includes(searchTerm.toLowerCase())
    //     );
    //     setFilteredProducts(filtered);
    // }




    // Handle sort using API sort endpoint
    async function handleSortService(sortBy: string, order: string) {
        try {
            const sortedResults = await productService.sortProducts(sortBy, order);
            setFilteredProducts(sortedResults);
        } catch (error) {
            console.error('Sort failed:', error);
        }
    }

    // Alternative: Client-side sorting (commented out)
    // This would sort products locally instead of using API
    // function handleSort(sortBy: string, order: string) {
    //     const sorted = [...filteredProducts].sort((a, b) => {
    //         let aValue, bValue;
            
    //         switch (sortBy) {
    //             case 'category':
    //                 aValue = a.category.toLowerCase();
    //                 bValue = b.category.toLowerCase();
    //                 break;
    //             case 'price':
    //                 aValue = a.price;
    //                 bValue = b.price;
    //                 break;
    //             case 'rating':
    //                 aValue = a.rating;
    //                 bValue = b.rating;
    //                 break;
    //             default:
    //                 return 0;
    //         }

    //         if (order === 'asc') {
    //             return aValue > bValue ? 1 : -1; // Ascending: smaller values first (A-Z, 1-10, low-high)
    //         } else {
    //             return aValue < bValue ? 1 : -1; // Descending: larger values first (Z-A, 10-1, high-low)
    //         }
    //     });
        
    //     setFilteredProducts(sorted);
    // }


    // Handle product deletion - update UI immediately after API call succeeds
    function handleDelete(deletedProduct: ProductModel) {
        // Remove deleted product from filtered products list
        // Note: We could also update the main products array, but since we're using API-based
        // search/sort, the filtered products array is what's currently displayed
        setFilteredProducts(prevFiltered => 
            prevFiltered.filter(product => product.id !== deletedProduct.id)
        );
    }

    return (
        <div className='Products'>
            <h1 className='products-title'>All Products</h1>
            <div className="products-filter-container">
                <div className="products-filter-left">
                    <SearchBar onSearch={handleSearchService} />
                    <SortBar onSort={handleSortService} />
                </div>
                <Link to='/products/add' className='add-product-link'>+</Link>
            </div>
            <div className="products-container">
                {/* Render each product as a ProductCard component */}
                {filteredProducts && filteredProducts.map(product => (
                    <ProductCard 
                        key={product.id} 
                        productCard={product} 
                        isDelete={true}              // Show delete button
                        onDelete={handleDelete}      // Callback for when delete is clicked
                    />
                ))}
            </div>

        </div>
    )
}
