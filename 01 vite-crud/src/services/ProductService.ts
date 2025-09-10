import axios from "axios";
import { appConfig } from "../utils/AppConfig";
import type ProductModel from "../models/ProductModel";

// Service class that handles all API calls related to products
class ProductService {
    
    // READ operation - Get all products from the API
    public async getProducts(): Promise<ProductModel[]> {
        const response = await axios.get(appConfig.productsUrl);
        // API returns products in a nested structure: { products: [...] }
        const products = response.data.products;
        return products;
    }

    // READ operation - Get a single product by its ID
    public async getProductById(productId: number): Promise<ProductModel> {
        const response = await axios.get(`${appConfig.productsUrl}/${productId}`);
        return response.data;
    }

    // SEARCH operation - Search products by term using API search endpoint
    public async searchProducts(searchTerm: string): Promise<ProductModel[]> {
        const response = await axios.get(`${appConfig.productsUrl}/search?q=${searchTerm}`);
        return response.data.products;
    }

    // SORT operation - Get products sorted by specified field and order
    public async sortProducts(sortBy: string, order: string): Promise<ProductModel[]> {
        const response = await axios.get(`${appConfig.productsUrl}?sortBy=${sortBy}&order=${order}`);
        return response.data.products;
    }

    // CREATE operation - Add a new product to the API
    public async addProduct(product: ProductModel): Promise<ProductModel> {
        const response = await axios.post(`${appConfig.productsUrl}/add`, product);
        return response.data;
    }

    // UPDATE operation - Edit an existing product by ID
    public async editProduct(productId: number, product: ProductModel): Promise<ProductModel> {
        const response = await axios.put(`${appConfig.productsUrl}/${productId}`, product);
        return response.data;
    }

    // DELETE operation - Remove a product by ID
    public async deleteProduct(productId: number): Promise<ProductModel> {
        const response = await axios.delete(`${appConfig.productsUrl}/${productId}`);
        return response.data;
    }
}

// Export a single instance (Singleton pattern)
// This ensures the same service instance is used throughout the app
export const productService = new ProductService();