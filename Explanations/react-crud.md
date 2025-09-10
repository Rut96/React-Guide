# React + TypeScript Mini‑Shop

==============================================
# INITIAL SETUP
==============================================

## 1 Add to `tsconfig.json`

```json
"strictNullChecks": false,
```

*Note:* acceptable for training; in production keep `true`.

---

## 2 Template folders organization

```markdown
├── src
│   ├── assets
│   ├── components
│   │   ├── layout
│   │   ├── pages
│   │   └── shared
│   ├── models
│   ├── services
│   ├── utils

```

```markdown
├── src
│   ├── assets
│   ├── components
│   │   ├── layout
│   │   │   ├── footer
│   │   │   ├── layout
│   │   │   ├── navbar
│   │   │   └── routing
│   │   ├── pages
│   │   │   ├── home
│   │   │   └── page404
│   │   └── shared
│   ├── models
│   ├── services
│   ├── utils
│   │   ├── AppConfig.ts

```

---

## 3 Configure

**`.env` →**

```
VITE_API_URL=https://dummyjson.com/
```

**`utils/AppConfig.ts` →**

```ts
class AppConfig {
	private readonly baseUrl = import.meta.env.VITE_API_URL;
	public readonly productsUrl = this.baseUrl + "products";
}

export const appConfig = new AppConfig();
```

**`services/ProductService.ts` →** (install axios: `npm i axios`)

```ts
import axios from "axios";
import { appConfig } from "../utils/AppConfig";

class ProductService { 
    public async getProducts() { //: Promise<ProductModel[]> {
        const response = await axios.get(appConfig.productsUrl);
        const products = response.data; // response.data.products
        return products;
    }
}

export const productService = new ProductService();
```

**add models for service →**

`models/ProductModel.ts`

```ts
import type ReviewModel from "./ReviewModel";

export default interface ProductModel {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    reviews: ReviewModel[];
    images: string[];
}
```

`models/ReviewModel.ts`

```ts
export default interface ReviewModel {
    rating: number;
    comment: string;
    date: string; 
    reviewerName: string;
    reviewerEmail: string;
}
```

---

## 4 Create a Home page and test the service there

`components/pages/home/Home.tsx`

```tsx
import { useEffect, useState } from 'react';
import './Home.css'
import type ProductModel from '../../../models/ProductModel';
import { productService } from '../../../services/ProductService';

export default function Home() {

    const [products, setProducts] = useState<ProductModel[]>([]);

    useEffect(() => {
        (async() => {
            const fetchedProducts = await productService.getProducts();
            setProducts(fetchedProducts);
            console.log(fetchedProducts); // here we'll see that besides `products`
                                          // the response has extra info, so in the
                                          // ProductService we add `.products`
                                          // i.e. -> response.data.products;
        })();
    },[])

  return (
    <div>
        <h1>Home</h1>
        <div className='products-container'>
            {products && products.map(product => (
                <div key={product.id} className='product-card'>
                    <h3>{product.title}</h3>
                    <p>Price: ${product.price}</p>
                </div>
            ))}
        </div>
    </div>
  )
}
```

---

## 5 For the Home page, get one random product

```tsx
const [randomProduct, setRandomProduct] = useState<ProductModel>();

useEffect(() => {
    (async () => {
        const fetchedProducts = await productService.getProducts();
        const randomIndex = Math.floor(Math.random() * fetchedProducts.length);
        const randomProduct = fetchedProducts[randomIndex];
        setRandomProduct(randomProduct);
    })();
}, [])
```

If you want to change it by button, move the fetch into a separate function and call it:

```tsx
export default function Home() {
    const [randomProduct, setRandomProduct] = useState<ProductModel>();
    
    useEffect(() => {
        fetchRandomProduct();
    }, [])

    async function fetchRandomProduct() {
        try {
            const fetchedProducts = await productService.getProducts();
            if (fetchedProducts.length > 0) {
                const randomIndex = Math.floor(Math.random() * fetchedProducts.length);
                const randomProduct = fetchedProducts[randomIndex];
                setRandomProduct(randomProduct);
            } else {
                setError('No products available');
            }
        } catch (err) {
            console.error('Error fetching products:', err);
        } 
    }

    return (
        
        <button className="shop-btn">Shop Now</button>
        <button onClick={fetchRandomProduct}>Random Product</button>
                   
    )
}
```

---

## 6 Build the `ProductCard` component

Example of prompt for AI:
> *Make me a basic, aesthetic, UI/UX‑friendly product card design in the CSS folder. If needed you can adjust the TSX too.*

**props:**

```ts
interface ProductCardProps {
    productCard: ProductModel
}
export default function ProductCard(props: ProductCardProps) {...}
```

==============================================
# NAVIGATION & ROUTING
==============================================

## 7 Build the Navbar

1. Install routing and wrap the app: `npm i react-router-dom`

```tsx
<StrictMode>
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
</StrictMode>,
```

2. Routes:

```tsx
export default function Routing() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/home" element={<Home />} />
            <Route path="*" element={<h1>404 - Not Found</h1>} />
        </Routes>
    )
}
```

3. Layout

```tsx
export default function Layout() {
  return (
    <div className='Layout'>
      <nav>
        <Navbar />
      </nav>
      <main>
        <Routing />
      </main>
    </div>
  )
}
```

4. Navbar:

```tsx
export default function Navbar() {
  return (
    <div className='Navbar'>
        <h2 className='logo'>ShopEase</h2>
        <div className="nav-links">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/products">Products</NavLink>
        </div>
    </div>
  )
}
```

==============================================
# PRODUCT MANAGEMENT
==============================================

## 8 Build the second page with all products

```tsx
export default function Products() {

    const [products, setProducts] = useState<ProductModel[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const fetchedProducts = await productService.getProducts();
                setProducts(fetchedProducts);
            } catch (error) {
                console.log(error);
            }
        })();
    }, []);

    return (
        <div className='Products'>
            <h1>All Products</h1>
            <div className="products-filter-container">
            </div>
            <div className="products-container">
                {products && products.map(product => (
                    <ProductCard key={product.id} productCard={product} />
                ))}
            </div>

        </div>
    )
}
```

---

## 9 Add filtering and search

**`SearchBar.tsx`**

```tsx
interface SearchBarProps {
    onSearch(searchTerm: string): void
}

export default function SearchBar(props: SearchBarProps) {

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        props.onSearch(e.target.value)
    }

    return (
        <div className="search-bar">
            <div className="search-input-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search products..."
                    onChange={handleInputChange}
                />
            </div>
        </div>
    )
}
```

**`Products.tsx` — state and function:**

```tsx
const [filteredProducts, setFilteredProducts] = useState<ProductModel[]>([]);

useEffect(() => {
    (async () => {
        try {
            const fetchedProducts = await productService.getProducts();
            setProducts(fetchedProducts);
            setFilteredProducts(fetchedProducts);
        } catch (error) {
            console.log(error);
        }
    })();
}, []);

function handleSearch(searchTerm: string) {
    const filtered = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
};
// ** in theory, we could avoid `filteredProducts`, but it’s good practice
// because adding more filters later becomes easier.
```

**Render by `filteredProducts`:**

```tsx
return (
    <div className='Products'>
        <h1>All Products</h1>
        <div className="products-filter-container">
            <SearchBar onSearch={handleSearch} />
            {/* <SortBar /> */}
            {/* <AddProduct /> */}
        </div>
        <div className="products-container">
            {filteredProducts && filteredProducts.map(product => (
                <ProductCard key={product.id} productCard={product} />
            ))}
        </div>

    </div>
)
```

**Sorting (`SortBar`)**

```tsx
interface SortBarProps {
    onSort(sortBy: string, order: string): void
}

export default function SortBar(props: SortBarProps) {

    function handleSortChange(e: React.ChangeEvent<HTMLSelectElement>) {
            const [sortBy, order] = e.target.value.split('-')
            props.onSort(sortBy, order)
    }

    return (
        <div className="sort-bar">
            <select
                className="sort-select"
                onChange={handleSortChange}
                defaultValue=""
            >
                <option value="" disabled>Sort by...</option>
                <option value="category-asc">Category (A-Z)</option>
                <option value="category-desc">Category (Z-A)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="rating-desc">Rating (Highest First)</option>
                <option value="rating-asc">Rating (Lowest First)</option>
            </select>
        </div>
    )
}
```

**`handleSort` (client):**

```tsx
function handleSort(sortBy: string, order: string) {
    const sorted = [...filteredProducts].sort((a, b) => {
        let aValue, bValue;

        switch (sortBy) {
            case 'category':
                aValue = a.category.toLowerCase();
                bValue = b.category.toLowerCase();
                break;
            case 'price':
                aValue = a.price;
                bValue = b.price;
                break;
            case 'rating':
                aValue = a.rating;
                bValue = b.rating;
                break;
            default:
                return 0;
        }

        if (order === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });

    setFilteredProducts(sorted);
}
```

---

## 10 Do the same but via API

**new service method**

```ts
public async searchProducts(searchTerm: string): Promise<ProductModel[]> {
    const response = await axios.get(`${appConfig.productsUrl}/search?q=${searchTerm}`);
    return response.data.products;
}
```

**new function in component**

```tsx
async function handleSearchService(searchTerm: string) {
    if (!searchTerm.trim()) {
        setFilteredProducts(products);
        return;
    }

    try {
        const searchResults = await productService.searchProducts(searchTerm);
        setFilteredProducts(searchResults);
    } catch (error) {
        console.log('Search failed:', error);
        setFilteredProducts([]);
    }
}
```

**and for sorting — service + function**

```ts
public async sortProducts(sortBy: string, order: string): Promise<ProductModel[]> {
    const response = await axios.get(`${appConfig.productsUrl}?sortBy=${sortBy}&order=${order}`);
    return response.data.products;
}
```

```tsx
async function handleSortService(sortBy: string, order: string) {
    try {
        const sortedResults = await productService.sortProducts(sortBy, order);
        setFilteredProducts(sortedResults);
    } catch (error) {
        console.error('Sort failed:', error);
    }
}
```

==============================================
# CRUD OPERATIONS
==============================================

## 11 Add **Add**

— *Note:* **DummyJSON Simulation:** The DummyJSON API simulates CRUD operations - add/edit/delete requests will appear to succeed and return realistic responses, but **data changes are NOT persisted**. This is expected behavior for demonstration purposes. **Check your browser's console logs** to see the API responses and verify that operations are working correctly. 

**react-hook-form:**

```tsx
export default function AddProduct() {

    const { register, handleSubmit } = useForm<ProductModel>();

    function onSubmit (data: ProductModel) {
        console.log(data); // just check we receive the data
    };

  return (
    <div className='AddProduct'>
        <form onSubmit={handleSubmit(onSubmit)} className='add-product-form'>
            <input type="text" placeholder='Product Title' {...register('title', { required: true })}/>
            <input type="text" placeholder='Product Description' {...register('description', { required: true })}/>
            <input type="text" placeholder='Category' {...register('category', { required: true })}/>
            <input type="number" placeholder='Price' {...register('price', { required: true })}/>
            <input type="number" placeholder='Rating' {...register('rating', { required: true })}/>
            <input type="number" placeholder='Stock' {...register('stock', { required: true })}/>
            <button className='add-product-btn'>Add Product</button>
        </form>
    </div>
  )
}
```

**final component**

```tsx
export default function AddProduct() {
    const { register, handleSubmit, reset } = useForm<ProductModel>();
    const navigate = useNavigate();

    async function onSubmit(data: ProductModel) {
        try {
            console.log('Submitting:', data);

            const newProduct = await productService.AddProduct(data);
            console.log('Response:', newProduct); // ← Check console to see simulated API response

            reset();
            navigate('/products');
        } catch (error) {
            console.error('Error adding product:', error);
        }
    }

    return (
        <div className='AddProduct'>
            <h1>Add New Product</h1>
            <form onSubmit={handleSubmit(onSubmit)} className='add-product-form'>
                <input type="text" placeholder='Product Title' {...register('title', { required: true })}/>
                <input type="text" placeholder='Product Description' {...register('description', { required: true })}/>
                <input type="text" placeholder='Category' {...register('category', { required: true })}/>
                <input type="number" step="0.01" placeholder='Price' {...register('price', { required: true, valueAsNumber: true })}/>
                <input type="number" step="0.1" min="0" max="5" placeholder='Rating' {...register('rating', { required: true, valueAsNumber: true })}/>
                <input type="number" placeholder='Stock' {...register('stock', { required: true, valueAsNumber: true })}/>
                <div className="form-buttons">
                    <button type="button" onClick={() => navigate('/products')} className='back-btn'>Back</button>
                    <button type="submit" className='add-product-btn'>Add Product</button>
                </div>
            </form>
        </div>
    )
}
```

**link to Add**

```tsx
<div className="products-filter-container">
    <SearchBar onSearch={handleSearchService} />
    <SortBar onSort={handleSortService} />
    <Link to='/products/add' className='add-product-link'>+ Add Product</Link>
</div>
```

---

## 12 Add **Edit**

**Routes**

```tsx
<Routes>
    <Route path="/" element={<Navigate to="/home" />} />
    <Route path="/home" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/add" element={<AddProduct />} />
    <Route path="/products/edit/:id" element={<EditProduct />} />
    <Route path="*" element={<h1>404 - Not Found</h1>} />
</Routes>
```

**Service**

```ts
public async getProductById(productId: number): Promise<ProductModel> {
    const response = await axios.get(`${appConfig.productsUrl}/${productId}`);
    return response.data;
}

public async editProduct(productId: number, product: ProductModel): Promise<ProductModel> {
    const response = await axios.put(`${appConfig.productsUrl}/${productId}`, product);
    return response.data;
}
```

**`EditProduct.tsx`**

```tsx
export default function EditProduct() {

    const { register, handleSubmit, reset, setValue } = useForm<ProductModel>();
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            loadProduct(+id);
        }
    }, [id]);

    async function loadProduct(productId: number) {
        try {
            const product = await productService.getProductById(productId);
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

    async function onSubmit(data: ProductModel) {
        try {
            console.log('Updating:', data);

            if (id) {
                const updatedProduct = await productService.editProduct(+id, data);
                console.log('Updated:', updatedProduct); // ← Check console to see simulated API response
            }

            reset();
            navigate('/products');
        } catch (error) {
            console.error('Error updating product:', error);
        }
    }

    return (
        <div className='EditProduct'>
            <h1>Edit Product</h1>
            <form onSubmit={handleSubmit(onSubmit)} className='edit-product-form'>
                <input type="text" placeholder='Product Title' {...register('title', { required: true })}/>
                <input type="text" placeholder='Product Description' {...register('description', { required: true })}/>
                <input type="text" placeholder='Category' {...register('category', { required: true })}/>
                <input type="number" step="0.01" placeholder='Price' {...register('price', { required: true, valueAsNumber: true })}/>
                <input type="number" step="0.1" min="0" max="5" placeholder='Rating' {...register('rating', { required: true, valueAsNumber: true })}/>
                <input type="number" placeholder='Stock' {...register('stock', { required: true, valueAsNumber: true })}/>
                <div className="form-buttons">
                    <button type="button" onClick={() => navigate('/products')} className='back-btn'>Back</button>
                    <button type="submit" className='edit-product-btn'>Update Product</button>
                </div>
            </form>
        </div>
    )
}
```

---

## 13 Add **Delete**

**Service**

```ts
public async deleteProduct(productId: number): Promise<ProductModel> {
    const response = await axios.delete(`${appConfig.productsUrl}/${productId}`);
    return response.data;
}
```

**Card props:**

```ts
interface ProductCardProps {
    productCard: ProductModel
    isDelete?: boolean // UI flag
    onDelete?(deletedProduct: ProductModel): void // lift to parent
}
```

**Delete function inside the card:**

```tsx
export default function ProductCard(props: ProductCardProps) {

    const { productCard, isDelete, onDelete } = props

    const handleDelete = async () => {
        try {
            const deletedProduct = await productService.deleteProduct(productCard.id)
            onDelete?.(deletedProduct);
            console.log('Product deleted:', deletedProduct); // ← Check console to see simulated API response

        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }
```

**Button in JSX:**

```tsx
{isDelete && (
    <button className="delete-button" onClick={handleDelete} >
        Delete
    </button>
)}
```

**Parent — render with flag + callback:**

```tsx
<div className="products-container">
    {filteredProducts && filteredProducts.map(product => (
        <ProductCard
            key={product.id}
            productCard={product}
            isDelete={true}
            onDelete={handleDelete}
        />
    ))}
</div>
```

**`handleDelete` in parent (`Products.tsx`):**

```tsx
function handleDelete(deletedProduct: ProductModel) {
    setProducts(prevProducts => prevProducts.filter(product => product.id !== deletedProduct.id));
    setFilteredProducts(prevFiltered => prevFiltered.filter(product => product.id !== deletedProduct.id));
}
```

**Final `Products.tsx`:**

```tsx
export default function Products() {

    const [products, setProducts] = useState<ProductModel[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<ProductModel[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const fetchedProducts = await productService.getProducts();
                setProducts(fetchedProducts);
                setFilteredProducts(fetchedProducts);
            } catch (error) {
                console.log(error);
            }
        })();
    }, []);

    async function handleSearchService(searchTerm: string) {
        if (!searchTerm.trim()) {
            setFilteredProducts(products);
            return;
        }

        try {
            const searchResults = await productService.searchProducts(searchTerm);
            setFilteredProducts(searchResults);
        } catch (error) {
            console.error('Search failed:', error);
            setFilteredProducts([]);
        }
    }

    // function handleSearch(searchTerm: string) {
    //     const filtered = products.filter(product =>
    //         product.title.toLowerCase().includes(searchTerm.toLowerCase())
    //     );
    //     setFilteredProducts(filtered);
    // }

    async function handleSortService(sortBy: string, order: string) {
        try {
            const sortedResults = await productService.sortProducts(sortBy, order);
            setFilteredProducts(sortedResults);
        } catch (error) {
            console.error('Sort failed:', error);
        }
    }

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
    //             return aValue > bValue ? 1 : -1;
    //         } else {
    //             return aValue < bValue ? 1 : -1;
    //         }
    //     });

    //     setFilteredProducts(sorted);
    // }

    function handleDelete(deletedProduct: ProductModel) {
        setProducts(prevProducts => prevProducts.filter(product => product.id !== deletedProduct.id));
        setFilteredProducts(prevFiltered => prevFiltered.filter(product => product.id !== deletedProduct.id));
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
                {filteredProducts && filteredProducts.map(product => (
                    <ProductCard key={product.id} productCard={product} isDelete={true} onDelete={handleDelete}/>
                ))}
            </div>

        </div>
    )
}
```

==============================================
# ADVANCED FEATURES
==============================================

## 14 Redux

Read redux file

---

## 15 Add a custom hook — Notyf

Old class version

```ts
import { Notyf } from "notyf";

class Notify {
    
    private notyf = new Notyf({
        duration: 3000,
        position: { x: "center", y: "top" },
        dismissible: true
    });

    public success(message: string): void {
        this.notyf.success(message);
    }

    public error(message: string): void {
        this.notyf.error(message);
    }
}

export const notify = new Notify();
```

New version `useNotyf`

```ts
import { useMemo } from 'react';
import { Notyf } from 'notyf';

export default function useNotyf() {
    const notyf = useMemo(() => new Notyf({
        duration: 3000,
        position: { x: "center", y: "top" },
        dismissible: true
    }), []);

    const success = (message: string): void => {
        notyf.success(message);
    };

    const error = (message: string): void => {
        notyf.error(message);
    };

    return { success, error };
}
```

Usage example in `Products.tsx`

```ts
const { success,error } = useNotyf();
```

```ts
useEffect(() => {
    (async () => {
        try {
            await productService.getProducts();
            success('Products loaded successfully');
        } catch (err) {
            error((err as Error).message);
        }
    })();
}, []);
```

---

## 16 Add a Loader

Stole CSS from this site (works great for demos):

[https://cssloaders.github.io/](https://cssloaders.github.io/)

Simple `Loader` component in `shared`

```tsx
import './Loader.css'

export default function Loader() {
    return (
        <div className="loading-container">
            <div className="loader"></div>
        </div>
    )
}
```

Add state where needed (now `Products.tsx`)

```ts
const [loading, setLoading] = useState(false);
```

Put into the effect

```tsx
useEffect(() => {
    (async () => {
        setLoading(true);
        try {
            await productService.getProducts();
            success('Products loaded successfully');
        } catch (err) {
            console.log(err);
            error((err as Error).message);
        } finally {
            setLoading(false);
        }
    })();
}, []);
```

And render e.g.

```tsx
<div className='Products'>
    <h1 className='products-title'>All Products</h1>

    {loading && <Loader />}
    
    <div className="products-filter-container"> 
    ...
```

Test it in two ways:

1. Simulate slow **internet** via browser devtools.
2. Simulate slow **server**:

```ts
class AppConfig {
    private readonly baseUrl = import.meta.env.VITE_API_URL;
    
    // Normal API calls (fast)
    // public readonly productsUrl = this.baseUrl + "products";
    
    // Testing API calls with delay (slow) 
    public readonly productsUrl = this.baseUrl + "products?delay=2000"; // 2 second delay for testing loader
}

export const appConfig = new AppConfig();
```

