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
  
  