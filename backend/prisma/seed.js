import { prisma } from '../src/db/prismaClient.js';
import { seedMovies } from '../src/data/movies.seed.js';

// El id lo genera la base de datos, así que no se inserta el de los datos de ejemplo.
const toMovieData = ({ id: _id, ...movieData }) => movieData;

const seed = async () => {
  const existingMovies = await prisma.movie.count();

  if (existingMovies > 0) {
    console.log(`La tabla ya tiene ${existingMovies} películas: no se insertan datos de ejemplo.`);
    return;
  }

  const { count } = await prisma.movie.createMany({ data: seedMovies.map(toMovieData) });
  console.log(`Insertadas ${count} películas de ejemplo.`);
};

try {
  await seed();
} finally {
  await prisma.$disconnect();
}
