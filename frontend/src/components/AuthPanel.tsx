import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { Button } from './ui/Button';
import { panelClass } from './ui/styles';

type AuthMode = 'login' | 'register';

export function AuthPanel() {
  const { user, isAdmin, logout } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');

  if (!user) {
    const isLogin = mode === 'login';

    return (
      <section className={panelClass} aria-label={isLogin ? 'Iniciar sesión' : 'Crear cuenta'}>
        <p className="mb-4 text-muted">
          {isLogin
            ? 'Inicia sesión para descubrir películas según tu estado de ánimo.'
            : 'Crea tu cuenta para descubrir películas según tu estado de ánimo.'}
        </p>

        {isLogin ? <LoginForm /> : <RegisterForm />}

        <p className="mt-4 text-sm text-muted">
          {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
          <Button variant="link" onClick={() => setMode(isLogin ? 'register' : 'login')}>
            {isLogin ? 'Regístrate' : 'Inicia sesión'}
          </Button>
        </p>
      </section>
    );
  }

  return (
    <section
      className={`${panelClass} flex flex-wrap items-center justify-between gap-4`}
      aria-label="Sesión"
    >
      <p>
        Hola, <strong>{user.name}</strong>
        {isAdmin && (
          <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-ink">
            Admin
          </span>
        )}
      </p>
      <Button onClick={logout}>Cerrar sesión</Button>
    </section>
  );
}
