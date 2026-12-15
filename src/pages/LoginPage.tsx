import { useState, type FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLoginMutation } from '../features/products/productsApi';
import { setToken } from '../features/auth/authSlice';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    try {
      const res = await login({ username: username.trim(), password }).unwrap();
      dispatch(setToken(res.accessToken));
      navigate('/');
    } catch {
      setErrorMessage('Неверный логин или пароль');
    }
  };

  return (
    <main style={{ padding: '16px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Вход</h1>
      <p style={{ fontSize: '14px', color: '#555' }}>
        Тестовый аккаунт: <code>emilys</code> / <code>emilyspass</code>
      </p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Логин
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ padding: '8px' }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ padding: '8px' }}
          />
        </label>

        {errorMessage && (
          <p role="alert" style={{ color: 'crimson', margin: 0 }}>
            {errorMessage}
          </p>
        )}

        <button type="submit" disabled={isLoading} style={{ padding: '10px' }}>
          {isLoading ? 'Входим...' : 'Войти'}
        </button>
      </form>
    </main>
  );
}
