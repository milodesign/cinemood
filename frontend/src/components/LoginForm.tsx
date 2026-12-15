import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useAuth } from '../hooks/useAuth';
import type { LoginCredentials } from '../types/auth';
import { Button } from './ui/Button';
import { errorTextClass, fieldClass, inputClass } from './ui/styles';

const EMPTY_CREDENTIALS: LoginCredentials = { email: '', password: '' };

export function LoginForm() {
  const { login } = useAuth();
  const [credentials, setCredentials] = useState(EMPTY_CREDENTIALS);
  const { error, isPending: isSubmitting, run } = useAsyncAction();

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    await run(() => login(credentials));
  };

  return (
    <form className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_auto]" onSubmit={handleSubmit}>
      <label className={fieldClass}>
        <span>Email</span>
        <input
          name="email"
          className={inputClass}
          type="email"
          autoComplete="email"
          value={credentials.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className={fieldClass}>
        <span>Contraseña</span>
        <input
          name="password"
          className={inputClass}
          type="password"
          autoComplete="current-password"
          value={credentials.password}
          onChange={handleChange}
          required
        />
      </label>

      <Button type="submit" variant="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Entrando…' : 'Iniciar sesión'}
      </Button>

      {error && (
        <p className={`${errorTextClass} col-span-full`} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
