import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { toggleFavorite } from '../features/favorites/favoritesSlice';

export function FavoritesPage() {
  const items = useSelector((state: RootState) => state.favorites.items);
  const dispatch = useDispatch();

  return (
    <main style={{ padding: '16px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Избранное</h1>
      {items.length === 0 ? (
        <p>В избранном пусто</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
            gap: '16px',
          }}
        >
          {items.map((product) => (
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
              </Link>
              <button
                type="button"
                onClick={() => dispatch(toggleFavorite(product))}
                style={{ marginTop: 'auto', padding: '8px', cursor: 'pointer' }}
              >
                Убрать из избранного
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
