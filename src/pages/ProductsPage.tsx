import { Link } from 'react-router-dom';
import { useGetProductsQuery } from '../features/products/productsApi';

export function ProductsPage() {
  const { data, isLoading, isError } = useGetProductsQuery({ limit: 12, skip: 0 });

  if (isLoading) return <p>Загрузка товаров...</p>;
  if (isError || !data) return <p>Не удалось загрузить список товаров.</p>;

  return (
    <main style={{ padding: '16px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Каталог товаров</h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {data.products.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '12px',
              textDecoration: 'none',
              color: 'inherit',
            }}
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
        ))}
      </div>
    </main>
  );
}
