import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main style={{ padding: '16px' }}>
      <h1>404 — Страница не найдена</h1>
      <Link to="/">Назад к списку</Link>
    </main>
  );
}
