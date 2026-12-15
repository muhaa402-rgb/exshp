export interface ProductReview {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }
  
  export interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    brand?: string;
    thumbnail: string;
    images: string[];
    reviews: ProductReview[];
  }
  
  export interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
  }

  export interface ProductCategory {
    slug: string;
    name: string;
    url: string;
  }
  
  export interface ProductsQueryArgs {
    limit?: number;
    skip?: number;
    q?: string;
    category?: string;
  }

  export interface LoginRequest {
    username: string;
    password: string;
  }
  
  export interface LoginResponse {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    image: string;
    accessToken: string;
  }
  
  export interface UserProfile {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    image: string;
  }
  
  export interface CreateProductRequest {
    title: string;
    price: number;
    category: string;
    description: string;
  }
  
  