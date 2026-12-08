import { prisma } from '../src/db/prismaClient.js';
import { requireEnv } from '../src/config/env.js';
import { ROLES } from '../src/constants/roles.js';
import { seedMovies } from '../src/data/movies.seed.js';
import { passwordHasher } from '../src/security/passwordHasher.js';
import { validateRegisterData } from '../src/validators/authValidator.js';

// El id lo genera la base de datos, así que no se inserta el de los datos de ejemplo.
const toMovieData = ({ id: _id, ...movieData }) => movieData;

const seedMoviesIfEmpty = async () => {
  const existingMovies = await prisma.movie.count();

  if (existingMovies > 0) {
    console.log(`La tabla ya tiene ${existingMovies} películas: no se insertan datos de ejemplo.`);
    return;
  }

  const { count } = await prisma.movie.createMany({ data: seedMovies.map(toMovieData) });
  console.log(`Insertadas ${count} películas de ejemplo.`);
};

// Único mecanismo para crear o promocionar un ADMIN (REQ-AUTH-03):
// requiere acceso a la terminal y al .env, nunca pasa por el registro público.
const seedAdmin = async () => {
  const { name, email, password } = validateRegisterData({
    name: requireEnv('ADMIN_NAME'),
    email: requireEnv('ADMIN_EMAIL'),
    password: requireEnv('ADMIN_PASSWORD'),
  });
  const passwordHash = await passwordHasher.hash(password);

  // Si el email ya existe, solo se promociona a ADMIN y conserva su contraseña.
  await prisma.user.upsert({
    where: { email },
    update: { role: ROLES.ADMIN },
    create: { name, email, passwordHash, role: ROLES.ADMIN },
  });
  console.log(`Administrador listo: ${email}`);
};

try {
  await seedMoviesIfEmpty();
  await seedAdmin();
} finally {
  await prisma.$disconnect();
}
