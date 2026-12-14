import 'dotenv/config';

const DEFAULT_PORT = 3000;
const DEFAULT_CORS_ORIGINS = 'http://localhost:5173';
const DEFAULT_JWT_EXPIRES_IN = '1d';
// Modelo de producción de Groq. Configurable porque Groq retira modelos con el tiempo.
const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-120b';

// Falla al arrancar si falta una variable imprescindible, en lugar de fallar más tarde.
export const requireEnv = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable de entorno obligatoria ${name}`);
  return value;
};

// Admite varias URLs separadas por comas. Se quita la barra final porque el navegador
// envía el origen sin ella y, si no coinciden exactamente, CORS bloquea la petición.
const parseOrigins = (value) =>
  value
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);

export const env = Object.freeze({
  port: Number(process.env.PORT) || DEFAULT_PORT,
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN || DEFAULT_CORS_ORIGINS),
  databaseUrl: requireEnv('DATABASE_URL'),
  jwtSecret: requireEnv('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || DEFAULT_JWT_EXPIRES_IN,
  // Opcional a propósito: sin clave, la app funciona con la respuesta alternativa (sin IA).
  groqApiKey: process.env.GROQ_API_KEY || null,
  groqModel: process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL,
});
