import 'dotenv/config';

const DEFAULT_PORT = 3000;
const DEFAULT_CORS_ORIGIN = 'http://localhost:5173';

export const env = Object.freeze({
  port: Number(process.env.PORT) || DEFAULT_PORT,
  corsOrigin: process.env.CORS_ORIGIN || DEFAULT_CORS_ORIGIN,
});
