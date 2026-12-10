import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

type AuthMode = 'login' | 'register';

export function AuthPanel() {
  const { user, isAdmin, logout } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');

  if (!user) {
    const isLogin = mode === 'login';

    return (
      <section className="panel auth-panel" aria-label={isLogin ? 'Iniciar sesión' : 'Crear cuenta'}>
        <p className="auth-panel__hint">
          {isLogin
            ? 'Inicia sesión para descubrir películas según tu estado de ánimo.'
            : 'Crea tu cuenta para descubrir películas según tu estado de ánimo.'}
        </p>

        {isLogin ? <LoginForm /> : <RegisterForm />}

        <p className="auth-panel__switch">
          {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
          <button
            type="button"
            className="link-button"
            onClick={() => setMode(isLogin ? 'register' : 'login')}
          >
            {isLogin ? 'Regístrate' : 'Inicia sesión'}
          </button>
        </p>
      </section>
    );
  }

  return (
    <section className="panel auth-panel auth-panel--signed-in" aria-label="Sesión">
      <p>
        Hola, <strong>{user.name}</strong>
        {isAdmin && <span className="role-badge">Admin</span>}
      </p>
      <button type="button" className="button" onClick={logout}>
        Cerrar sesión
      </button>
    </section>
  );
}
