import "dotenv/config";
import { defineConfig } from "prisma/config";

// La terminal de Prisma (migraciones) usa la conexión directa de Supabase.
// La aplicación usa DATABASE_URL (conexión con pooling) al crear el cliente.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "node prisma/seed.js",
  },
  datasource: {
    url: process.env["DIRECT_URL"],
  },
});
