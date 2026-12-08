import { useAuth } from '../hooks/useAuth';
import { LoginForm } from './LoginForm';

export function AuthPanel() {
  const { user, isAdmin, logout } = useAuth();

  if (!user) {
    return (
      <section className="panel auth-panel" aria-label="Iniciar sesión">
        <LoginForm />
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
