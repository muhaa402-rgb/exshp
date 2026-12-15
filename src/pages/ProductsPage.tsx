import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from '../features/products/productsApi';
import { toggleFavorite } from '../features/favorites/favoritesSlice';
import type { RootState } from '../app/store';
import { useDebounce } from '../hooks/useDebounce';

const PAGE_SIZE = 12;

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = Number(searchParams.get('page') ?? '1');
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
  const urlQuery = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';

  const [searchInput, setSearchInput] = useState(urlQuery);
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (debouncedSearch === urlQuery) return;
    const next = new URLSearchParams(searchParams);
    if (debouncedSearch.trim()) {
      next.set('q', debouncedSearch.trim());
      next.delete('category');
    } else {
      next.delete('q');
    }
    next.set('page', '1');
    setSearchParams(next);
  }, [debouncedSearch, urlQuery, searchParams, setSearchParams]);

  const { data: categories } = useGetCategoriesQuery();
  const { data, isLoading, isError } = useGetProductsQuery({
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    q: urlQuery,
    category,
  });

  const dispatch = useDispatch();
  const favoriteIds = useSelector(
    (state: RootState) => new Set(state.favorites.items.map((item) => item.id))
  );

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  const handleCategoryChange = (nextCategory: string) => {
    const next = new URLSearchParams(searchParams);
    if (nextCategory) {
      next.set('category', nextCategory);
      next.delete('q');
      setSearchInput('');
    } else {
      next.delete('category');
    }
    next.set('page', '1');
    setSearchParams(next);
  };

  const handlePageChange = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  };

  return (
    <main style={{ padding: '16px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Каталог товаров</h1>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '16px',
        }}
      >
        <input
          type="search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Поиск товаров..."
          style={{ flex: '1 1 220px', minWidth: 0, padding: '8px' }}
        />
        <select
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
          style={{ flex: '1 1 180px', minWidth: 0, padding: '8px' }}
        >
          <option value="">Все категории</option>
          {categories?.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p>Загрузка товаров...</p>}
      {isError && <p>Не удалось загрузить список товаров</p>}

      {!isLoading && !isError && data && data.products.length === 0 && (
        <p>Ничего не найдено</p>
      )}

      {!isLoading && !isError && data && data.products.length > 0 && (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
              gap: '16px',
            }}
          >
            {data.products.map((product) => {
              const isFav = favoriteIds.has(product.id);
              return (
                <article
                  key={product.id}
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <Link
                    to={`/products/${product.id}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      style={{ width: '100%', height: '160px', objectFit: 'cover' }}
                    />
                    <h3>{product.title}</h3>
                    <p>Цена: ${product.price}</p>
                    <p>Рейтинг: {product.rating}</p>
                    <p>Категория: {product.category}</p>
                  </Link>
                  <button
                    type="button"
                    onClick={() => dispatch(toggleFavorite(product))}
                    style={{ marginTop: 'auto', padding: '8px', cursor: 'pointer' }}
                  >
                    {isFav ? 'Убрать из избранного' : 'В избранное'}
                  </button>
                </article>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '20px',
            }}
          >
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => handlePageChange(page - 1)}
            >
              Назад
            </button>
            <span>
              Страница {page} из {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => handlePageChange(page + 1)}
            >
              Вперёд
            </button>
          </div>
        </>
      )}
    </main>
  );
}
