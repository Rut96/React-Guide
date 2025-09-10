# 🛍️ React Redux CRUD Mini-Shop


A modern React TypeScript application implementing a complete CRUD (Create, Read, Update, Delete) mini-shop with Redux state management. Built following best practices and step-by-step development approach.

## 📋 Table of Contents

- [🛍️ React Redux CRUD Mini-Shop](#️-react-redux-crud-mini-shop)
  - [📋 Table of Contents](#-table-of-contents)
  - [🎯 Project Overview](#-project-overview)
  - [🚀 Technologies Used](#-technologies-used)
  - [📁 Project Structure](#-project-structure)
  - [⚙️ Installation & Setup](#️-installation--setup)
  - [✨ Features](#-features)
  - [🏗️ Architecture](#️-architecture)
  - [🌐 API Integration](#-api-integration)
  - [🛠️ Development](#️-development)
  - [📦 Components Documentation](#-components-documentation)
  - [📝 Markdown Preview Enhanced](#-markdown-preview-enhanced)
  - [🤝 Contributing](#-contributing)

## 🎯 Project Overview

This is a comprehensive e-commerce mini-shop application built with React, TypeScript, and Redux Toolkit. The application demonstrates modern React development patterns, including:

- **Full CRUD Operations**: Complete product management system
- **Redux State Management**: Global state management with Redux Toolkit
- **API Integration**: Real API calls with axios
- **Modern React Patterns**: Hooks, functional components, and TypeScript
- **Responsive Design**: Mobile-friendly UI/UX
- **Error Handling**: Comprehensive error management and notifications

## 🚀 Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.1.1 | UI Library |
| **TypeScript** | ~5.8.3 | Type Safety |
| **Redux Toolkit** | 2.9.0 | State Management |
| **React Redux** | 9.2.0 | React-Redux Integration |
| **React Router DOM** | 7.8.2 | Routing |
| **React Hook Form** | 7.62.0 | Form Management |
| **Axios** | 1.11.0 | HTTP Client |
| **Notyf** | 3.10.0 | Toast Notifications |
| **Vite** | 7.1.2 | Build Tool |
| **ESLint** | 9.33.0 | Code Linting |

## 📁 Project Structure

```
02 vite-crud-redux/
├── 📂 public/                    # Static assets
├── 📂 src/
│   ├── 📂 assets/                # Images, icons, and static files
│   ├── 📂 components/
│   │   ├── 📂 layout/            # Layout components
│   │   │   ├── 📂 footer/        # Footer component
│   │   │   ├── 📂 layout/        # Main layout wrapper
│   │   │   ├── 📂 navbar/        # Navigation bar
│   │   │   └── 📂 routing/       # Route definitions
│   │   ├── 📂 pages/             # Page components
│   │   │   ├── 📂 home/          # Home page
│   │   │   └── 📂 products/      # Products listing page
│   │   ├── 📂 productArea/       # Product-specific components
│   │   │   ├── 📂 AddProduct/    # Add product form
│   │   │   ├── 📂 EditProduct/   # Edit product form
│   │   │   └── 📂 ProductCard/   # Product display card
│   │   └── 📂 shared/            # Reusable components
│   │       ├── 📂 loader/        # Loading spinner
│   │       ├── 📂 SearchBar/     # Search functionality
│   │       └── 📂 SortBar/       # Sorting controls
│   ├── 📂 models/                # TypeScript interfaces
│   │   ├── ProductModel.ts       # Product data structure
│   │   └── ReviewModel.ts        # Review data structure
│   ├── 📂 redux/                 # Redux store and slices
│   │   ├── ProductSlice.ts       # Product state management
│   │   └── Store.ts             # Redux store configuration
│   ├── 📂 services/              # API services
│   │   └── ProductService.ts     # Product API calls
│   ├── 📂 utils/                 # Utility functions and configs
│   │   ├── AppConfig.ts          # App configuration
│   │   ├── Notify.ts            # Notification utilities
│   │   ├── UseNotyf.ts          # Custom notification hook
│   │   └── UseTitle.ts          # Custom title hook
│   ├── main.tsx                  # Application entry point
│   └── index.css                 # Global styles
├── 📂 Explanations/              # Documentation
│   ├── react-crud.md            # CRUD implementation guide
│   └── react-redux.md           # Redux implementation guide
├── .env                          # Environment variables
├── package.json                  # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration
└── README.md                     # Project documentation
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd "02 vite-crud-redux"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file in the root directory
   VITE_API_URL=https://dummyjson.com/
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## ✨ Features

### Core Features
- ✅ **Product Listing**: Display all products with pagination
- ✅ **Product Search**: Real-time search functionality
- ✅ **Product Sorting**: Sort by price, rating, category
- ✅ **Add Product**: Create new products
- ✅ **Edit Product**: Update existing products
- ✅ **Delete Product**: Remove products with confirmation
- ✅ **Responsive Design**: Works on desktop and mobile

### Advanced Features
- 🔄 **Redux State Management**: Centralized state with Redux Toolkit
- 🎯 **TypeScript Integration**: Full type safety
- 📱 **React Hook Form**: Efficient form handling
- 🔔 **Toast Notifications**: User feedback with Notyf
- ⚡ **Loading States**: Professional loading indicators
- 🛡️ **Error Handling**: Comprehensive error management
- 🎨 **Custom Hooks**: Reusable functionality
- 🔍 **Client-side Filtering**: Local search and sort

## 🏗️ Architecture

### Redux State Management

The application uses Redux Toolkit for state management:

```typescript
// Global State Structure
export type AppState = {
    products: ProductModel[];
};

// Product Slice Actions
- initProducts: Initialize products from API
- addProduct: Add new product to state
- updateProduct: Update existing product
- deleteProduct: Remove product from state
```

### Data Flow

1. **Component** → dispatches action
2. **Action** → sent to reducer
3. **Reducer** → updates state
4. **State** → triggers component re-render
5. **Component** → reflects new state

### Service Layer

Services handle API communication and automatically sync with Redux:

```typescript
// ProductService methods automatically dispatch Redux actions
- getProducts() → initProducts action
- addProduct() → addProduct action
- editProduct() → updateProduct action
- deleteProduct() → deleteProduct action
```

## 🌐 API Integration

The application integrates with **DummyJSON API** for realistic data:

- **Base URL**: `https://dummyjson.com/`
- **Endpoints Used**:
  - `GET /products` - Fetch all products
  - `GET /products/{id}` - Fetch single product
  - `GET /products/search?q={query}` - Search products
  - `POST /products/add` - Add new product
  - `PUT /products/{id}` - Update product
  - `DELETE /products/{id}` - Delete product

> **Note**: DummyJSON simulates CRUD operations. Changes are not persisted but return realistic responses for demonstration.

## 🛠️ Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

### Development Workflow

1. **Feature Development**
   - Create feature branch
   - Implement component
   - Update Redux slice if needed
   - Add API service methods
   - Test functionality

2. **Testing**
   - Test with slow network (DevTools → Network → Slow 3G)
   - Test with API delays (`?delay=2000`)
   - Verify Redux DevTools integration

3. **Code Quality**
   - Run ESLint: `npm run lint`
   - Check TypeScript: `tsc --noEmit`
   - Test build: `npm run build`

## 📦 Components Documentation

### Core Components

| Component | Purpose | Props |
|-----------|---------|-------|
| **Layout** | Main app wrapper with navigation | - |
| **Navbar** | Navigation with routing links | - |
| **Home** | Landing page with featured product | - |
| **Products** | Product listing with search/sort | - |
| **ProductCard** | Individual product display | `productCard`, `isDelete?`, `onDelete?` |
| **AddProduct** | Create new product form | - |
| **EditProduct** | Update existing product form | - |
| **SearchBar** | Search input component | `onSearch` |
| **SortBar** | Sorting dropdown | `onSort` |
| **Loader** | Loading spinner | - |

### Custom Hooks

| Hook | Purpose |
|------|---------|
| **useNotyf** | Toast notifications |
| **useTitle** | Dynamic page titles |

## 📝 Markdown Preview Enhanced

To get the best experience viewing this README and project documentation:

### Recommended VS Code Extensions

1. **Markdown Preview Enhanced** by Yiyi Wang
   ```
   Name: Markdown Preview Enhanced
   Id: shd101wyy.markdown-preview-enhanced
   ```

2. **Additional Helpful Extensions**:
   - **Markdown All in One** - Complete markdown support
   - **GitLens** - Enhanced Git capabilities
   - **ES7+ React/Redux/React-Native snippets** - Code snippets

### Features Available with Markdown Preview Enhanced

- 📊 **Mermaid Diagrams**: Visualize architecture
- 📈 **Charts**: Display data relationships  
- 🔗 **Table of Contents**: Auto-generated navigation
- 📱 **Mobile Preview**: Responsive documentation
- 🎨 **Custom CSS**: Styled documentation
- 📄 **PDF Export**: Professional documentation export

### Viewing Tips

1. **Open Preview**: `Ctrl+Shift+V` (Windows/Linux) or `Cmd+Shift+V` (Mac)
2. **Side-by-side**: `Ctrl+K V` for split view
3. **Scroll Sync**: Synchronized scrolling between editor and preview
4. **Math Expressions**: Full LaTeX math support

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

**Built with ❤️ using React, TypeScript, and Redux Toolkit**

*This project demonstrates modern React development practices and serves as a comprehensive learning resource for building production-ready applications.*