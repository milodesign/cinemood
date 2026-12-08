import 'dotenv/config';

const DEFAULT_PORT = 3000;
const DEFAULT_CORS_ORIGIN = 'http://localhost:5173';
const DEFAULT_JWT_EXPIRES_IN = '1d';

// Falla al arrancar si falta una variable imprescindible, en lugar de fallar más tarde.
export const requireEnv = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable de entorno obligatoria ${name}`);
  return value;
};

export const env = Object.freeze({
  port: Number(process.env.PORT) || DEFAULT_PORT,
  corsOrigin: process.env.CORS_ORIGIN || DEFAULT_CORS_ORIGIN,
  databaseUrl: requireEnv('DATABASE_URL'),
  jwtSecret: requireEnv('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || DEFAULT_JWT_EXPIRES_IN,
});
