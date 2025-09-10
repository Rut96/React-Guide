# Vite CRUD Application - Student Learning Project

A modern React + TypeScript e-commerce application built with Vite, demonstrating CRUD (Create, Read, Update, Delete) operations and modern web development practices.

## 🎯 Learning Objectives

This project teaches students:
- **React Fundamentals**: Components, hooks, state management, and lifecycle methods
- **TypeScript Integration**: Type safety, interfaces, and modern JavaScript features
- **API Integration**: REST API consumption using Axios
- **Form Handling**: React Hook Form for efficient form management
- **Routing**: Client-side navigation with React Router
- **Modern Build Tools**: Vite for fast development and building

## 🏗️ Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── layout/          # Main app layout wrapper
│   │   ├── navbar/          # Navigation component
│   │   └── routing/         # Route definitions
│   ├── pages/
│   │   ├── home/           # Home page with random product
│   │   └── products/       # Products listing page
│   ├── productArea/
│   │   ├── AddProduct/     # Form to add new products
│   │   ├── EditProduct/    # Form to edit existing products
│   │   └── ProductCard/    # Reusable product display component
│   └── shared/
│       ├── SearchBar/      # Reusable search input
│       └── SortBar/        # Reusable sort dropdown
├── models/
│   ├── ProductModel.ts     # Product data interface
│   └── ReviewModel.ts      # Review data interface
├── services/
│   └── ProductService.ts   # API communication layer
└── utils/
    ├── AppConfig.ts        # Configuration and environment variables
    └── UseTitle.ts         # Custom hook for page titles
```

## 🛠️ Technologies Used

- **React 19** - UI library for building user interfaces
- **TypeScript** - Static type checking for JavaScript
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **React Hook Form** - Efficient form handling with minimal re-renders
- **Axios** - HTTP client for API requests
- **CSS Modules** - Component-scoped styling

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd vite-crud
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🌐 API Integration

This project uses [DummyJSON](https://dummyjson.com/) as a mock API for learning purposes.

**Base URL**: `https://dummyjson.com/`

### Endpoints Used:
- `GET /products` - Fetch all products
- `GET /products/{id}` - Fetch single product
- `GET /products/search?q={term}` - Search products
- `GET /products?sortBy={field}&order={asc|desc}` - Sort products
- `POST /products/add` - Add new product
- `PUT /products/{id}` - Update existing product
- `DELETE /products/{id}` - Delete product

## 📚 Key Learning Concepts

### 1. React Hooks
```typescript
// State management
const [products, setProducts] = useState<ProductModel[]>([]);

// Side effects
useEffect(() => {
    loadProducts();
}, []);

// Custom hooks
const useTitle = (title: string) => {
    useEffect(() => {
        document.title = title;
    }, [title]);
};
```

### 2. TypeScript Interfaces
```typescript
interface ProductModel {
    id: number;
    title: string;
    price: number;
    // ... more properties
}
```

### 3. Service Pattern
```typescript
class ProductService {
    async getProducts(): Promise<ProductModel[]> {
        const response = await axios.get(apiUrl);
        return response.data.products;
    }
}
```

### 4. Form Handling with React Hook Form
```typescript
const { register, handleSubmit, reset } = useForm<ProductModel>();

const onSubmit = async (data: ProductModel) => {
    await productService.addProduct(data);
    reset();
    navigate('/products');
};
```

### 5. Routing with React Router
```typescript
<Routes>
    <Route path="/home" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/add" element={<AddProduct />} />
    <Route path="/products/edit/:id" element={<EditProduct />} />
</Routes>
```

## 🎨 Features Implemented

### ✅ CRUD Operations
- **Create**: Add new products with form validation
- **Read**: View all products, search, and sort functionality
- **Update**: Edit existing product details
- **Delete**: Remove products from the system

### ✅ User Interface
- Responsive design for mobile and desktop
- Product cards with images, ratings, and pricing
- Search and sort functionality
- Loading states and error handling
- Navigation with active state indicators

### ✅ Code Quality
- TypeScript for type safety
- ESLint configuration for code quality
- Component-based architecture
- Separation of concerns (services, models, components)
- Reusable components (SearchBar, SortBar, ProductCard)

## 🧠 Learning Exercises

### Beginner Level
1. **Add loading spinners** to API calls
2. **Implement error boundaries** for better error handling
3. **Add form validation** with custom error messages
4. **Create a footer component** with your information

### Intermediate Level
1. **Add product categories filtering**
2. **Implement pagination** for the products list
3. **Add a favorites system** using local storage
4. **Create a shopping cart** functionality

### Advanced Level
1. **Add user authentication** and protected routes
2. **Implement infinite scrolling** instead of pagination
3. **Add unit tests** using Jest and React Testing Library
4. **Optimize performance** with React.memo and useMemo

## 🐛 Common Issues & Solutions

### Development Server Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
- Check that all interfaces match the API response structure
- Ensure proper type annotations on function parameters
- Use optional chaining (`?.`) for potentially undefined values

### API Issues
- The DummyJSON API is for learning only - changes won't persist
- Check network tab in browser dev tools for API responses
- Verify CORS settings if using a different API

## 📖 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Hook Form](https://react-hook-form.com/)
- [React Router](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/docs/intro)

## 🎓 Next Steps

After mastering this project, consider exploring:
- **State Management**: Redux Toolkit or Zustand
- **Styling**: Styled-components or Tailwind CSS
- **Testing**: Jest, React Testing Library
- **Backend Development**: Node.js with Express
- **Database Integration**: MongoDB or PostgreSQL
- **Deployment**: Vercel, Netlify, or AWS

---

**Happy Learning! 🚀**

Remember: The best way to learn is by doing. Try to understand each concept, experiment with the code, and don't hesitate to break things - that's how you learn!