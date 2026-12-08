import type { Session } from '../types/auth';

const SESSION_STORAGE_KEY = 'cinemood.session';

// Comprobación mínima: lo guardado en el navegador puede estar corrupto o haber sido editado a mano.
const isSession = (value: unknown): value is Session => {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<Session>;
  return typeof candidate.token === 'string' && typeof candidate.user === 'object';
};

const loadSession = (): Session | null => {
  try {
    const storedValue = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!storedValue) return null;

    const parsedValue: unknown = JSON.parse(storedValue);
    return isSession(parsedValue) ? parsedValue : null;
  } catch {
    return null;
  }
};

const saveSession = (session: Session) => {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
};

const clearSession = () => {
  localStorage.removeItem(SESSION_STORAGE_KEY);
};

const getToken = (): string | null => loadSession()?.token ?? null;

export const sessionStore = { loadSession, saveSession, clearSession, getToken };
