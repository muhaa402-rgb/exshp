import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../features/favorites/favoritesSlice';
import type { RootState } from '../app/store';
import { Link, useParams } from 'react-router-dom';
import { useGetProductByIdQuery } from '../features/products/productsApi';

export function ProductDetailPage() {
  const { id } = useParams();
  const numericId = Number(id);
  const isValidId = Number.isInteger(numericId) && numericId > 0;

  const { data: product, isLoading, isError } = useGetProductByIdQuery(numericId, {
    skip: !isValidId,
  });
  const dispatch = useDispatch();
  const isFavorite = useSelector((state: RootState) =>
  state.favorites.items.some((item) => item.id === numericId)
  );

  if (!isValidId) {
    return (
      <main style={{ padding: '16px' }}>
        <p>Товар не найден</p>
        <Link to="/">Назад к списку</Link>
      </main>
    );
  }

  if (isLoading) return <p>Загрузка товара...</p>;
  if (isError || !product) {
    return (
      <main style={{ padding: '16px' }}>
        <p>Товар не найден или произошла ошибка загрузки</p>
        <Link to="/">Назад к списку</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: '16px', maxWidth: '900px', margin: '0 auto' }}>
      <Link to="/">Назад к списку</Link>
      <h1>{product.title}</h1>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <button
      type="button"
      onClick={() => dispatch(toggleFavorite(product))}
      style={{ padding: '8px 12px', cursor: 'pointer', marginBottom: '12px' }}
      >
      {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
        {product.images.map((src) => (
          <img
            key={src}
            src={src}
            alt={product.title}
            style={{ width: '180px', height: '180px', objectFit: 'cover' }}
          />
        ))}
      </div>
      <p>{product.description}</p>
      <p>Бренд: {product.brand ?? 'Не указан'}</p>
      <p>Остаток: {product.stock}</p>
      <h2>Отзывы</h2>
      {product.reviews.map((review, index) => (
        <article key={`${review.reviewerEmail}-${index}`} style={{ marginBottom: '12px' }}>
          <strong>{review.reviewerName}</strong> — {review.rating}/5
          <p>{review.comment}</p>
        </article>
      ))}
    </main>
  );
}
