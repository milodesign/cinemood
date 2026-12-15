import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useAuth } from '../hooks/useAuth';
import type { RegisterData } from '../types/auth';
import { Button } from './ui/Button';
import { errorTextClass, fieldClass, inputClass } from './ui/styles';

// Las mismas reglas que valida el backend; aquí solo sirven para avisar antes de enviar.
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;
const MAX_NAME_LENGTH = 100;

const EMPTY_REGISTER_DATA: RegisterData = { name: '', email: '', password: '' };

export function RegisterForm() {
  const { register } = useAuth();
  const [data, setData] = useState(EMPTY_REGISTER_DATA);
  const { error, isPending: isSubmitting, run } = useAsyncAction();

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    await run(() => register(data));
  };

  return (
    <form
      className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
      onSubmit={handleSubmit}
    >
      <label className={fieldClass}>
        <span>Nombre</span>
        <input
          name="name"
          className={inputClass}
          autoComplete="name"
          maxLength={MAX_NAME_LENGTH}
          value={data.name}
          onChange={handleChange}
          required
        />
      </label>

      <label className={fieldClass}>
        <span>Email</span>
        <input
          name="email"
          className={inputClass}
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className={fieldClass}>
        <span>Contraseña (mínimo {MIN_PASSWORD_LENGTH} caracteres)</span>
        <input
          name="password"
          className={inputClass}
          type="password"
          autoComplete="new-password"
          minLength={MIN_PASSWORD_LENGTH}
          maxLength={MAX_PASSWORD_LENGTH}
          value={data.password}
          onChange={handleChange}
          required
        />
      </label>

      <Button type="submit" variant="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
      </Button>

      {error && (
        <p className={`${errorTextClass} col-span-full`} role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
