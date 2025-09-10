import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../../pages/home/Home";
import Products from "../../pages/products/Products";
import AddProduct from "../../productArea/AddProduct/AddProduct";
import EditProduct from "../../productArea/EditProduct/EditProduct";

// Routing component that defines all application routes
// Uses React Router to manage navigation between different pages
export default function Routing() {
    return (
        <Routes>
            {/* Root path redirects to home page */}
            <Route path="/" element={<Navigate to="/home" />} />
            {/* Home page route */}
            <Route path="/home" element={<Home />} />
            {/* Products listing page */}
            <Route path="/products" element={<Products />} />
            {/* Add new product form */}
            <Route path="/products/add" element={<AddProduct />} />
            {/* Edit existing product form - :id is a URL parameter */}
            <Route path="/products/edit/:id" element={<EditProduct />} />
            {/* Catch-all route for 404 errors */}
            <Route path="*" element={<h1>404 - Not Found</h1>} />
        </Routes>
    )
}
