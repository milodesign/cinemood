import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { LoginCredentials } from '../types/auth';

const EMPTY_CREDENTIALS: LoginCredentials = { email: '', password: '' };

export function LoginForm() {
  const { login } = useAuth();
  const [credentials, setCredentials] = useState(EMPTY_CREDENTIALS);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  // Si el login va bien, este formulario desaparece (AuthPanel muestra el saludo),
  // por eso solo se restablece `isSubmitting` cuando hay un error.
  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(credentials);
    } catch (err) {
      setError(getErrorMessage(err));
      setIsSubmitting(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label className="form-field">
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={credentials.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className="form-field">
        <span>Contraseña</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          value={credentials.password}
          onChange={handleChange}
          required
        />
      </label>

      <button type="submit" className="button button--primary" disabled={isSubmitting}>
        {isSubmitting ? 'Entrando…' : 'Iniciar sesión'}
      </button>

      {error && (
        <p className="status status--error login-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
