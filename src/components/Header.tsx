import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';

export function Header() {
  const count = useSelector((state: RootState) => state.favorites.items.length);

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
      <nav style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Link to="/">Каталог</Link>
        <Link to="/favorites">Избранное ({count})</Link>
      </nav>
    </header>
  );
}
