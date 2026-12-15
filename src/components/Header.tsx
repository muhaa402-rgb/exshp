import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { logout } from '../features/auth/authSlice';
import { productsApi, useGetMeQuery } from '../features/products/productsApi';

export function Header() {
  const count = useSelector((state: RootState) => state.favorites.items.length);
  const token = useSelector((state: RootState) => state.auth.accessToken);
  const dispatch = useDispatch();

  const { data: user } = useGetMeQuery(undefined, {
    skip: !token,
  });

  const handleLogout = () => {
    dispatch(logout());
    dispatch(productsApi.util.resetApiState());
  };

  return (
    <header
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        borderBottom: '1px solid #ddd',
      }}
    >
      <Link to="/" style={{ fontWeight: 700, textDecoration: 'none', color: 'inherit' }}>
        Магазин
      </Link>

      <nav
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        <Link to="/">Каталог</Link>
        <Link to="/favorites">Избранное ({count})</Link>
        <Link to="/products/new">Добавить товар</Link>

        {token ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {user && (
              <>
                <img
                  src={user.image}
                  alt={user.firstName}
                  style={{ width: '28px', height: '28px', borderRadius: '50%' }}
                />
                <span>
                  {user.firstName} {user.lastName}
                </span>
              </>
            )}
            <button type="button" onClick={handleLogout}>
              Выйти
            </button>
          </div>
        ) : (
          <Link to="/login">Войти</Link>
        )}
      </nav>
    </header>
  );
}
