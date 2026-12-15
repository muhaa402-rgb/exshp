import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product, ProductCategory, ProductsQueryArgs, ProductsResponse } from './types';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductsQueryArgs>({
      query: ({ limit = 12, skip = 0, q = '', category = '' }) => {
        const trimmed = q.trim();
        if (trimmed) {
          return `products/search?q=${encodeURIComponent(trimmed)}&limit=${limit}&skip=${skip}`;
        }
        if (category) {
          return `products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
        }
        return `products?limit=${limit}&skip=${skip}`;
      },
    }),
    getCategories: builder.query<ProductCategory[], void>({
      query: () => 'products/categories',
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `products/${id}`,
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetProductByIdQuery,
} = productsApi;
