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