import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  CreateProductRequest,
  LoginRequest,
  LoginResponse,
  Product,
  ProductCategory,
  ProductsQueryArgs,
  ProductsResponse,
  UserProfile,
} from './types';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as { auth?: { accessToken: string | null } };
      const token = state.auth?.accessToken;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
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
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getMe: builder.query<UserProfile, void>({
      query: () => 'auth/me',
    }),
    addProduct: builder.mutation<Product, CreateProductRequest>({
      query: (body) => ({
        url: 'products/add',
        method: 'POST',
        body,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data: created } = await queryFulfilled;
          const newProduct: Product = {
            id: Date.now(),
            title: created.title ?? arg.title,
            description: created.description ?? arg.description,
            category: created.category ?? arg.category,
            price: created.price ?? arg.price,
            rating: created.rating ?? 5,
            stock: created.stock ?? 10,
            brand: created.brand ?? 'Custom',
            thumbnail:
              created.thumbnail ?? 'https://placehold.co',
            images: created.images ?? [
              'https://placehold.co',
            ],
            reviews: created.reviews ?? [],
          };

          dispatch(
            productsApi.util.updateQueryData(
              'getProducts',
              { limit: 12, skip: 0, q: '', category: '' },
              (draft) => {
                draft.products.unshift(newProduct);
                draft.total += 1;
              }
            )
          );
        } catch {
        }
      },
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetProductByIdQuery,
  useLoginMutation,
  useGetMeQuery,
  useAddProductMutation,
} = productsApi;
