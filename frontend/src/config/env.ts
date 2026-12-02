const DEFAULT_API_URL = 'http://localhost:3000';

export const env = Object.freeze({
  apiUrl: import.meta.env.VITE_API_URL || DEFAULT_API_URL,
});
