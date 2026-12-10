// Mismas funciones y mismos valores de retorno que inMemoryMovieRepository,
// para que el servicio pueda usar cualquiera de los dos sin cambios.

// Solo se devuelven los campos que forman parte del contrato de la API.
const MOVIE_FIELDS = {
  id: true,
  title: true,
  year: true,
  director: true,
  synopsis: true,
  emotions: true,
};

// Código de Prisma cuando un update o delete no encuentra el registro.
const RECORD_NOT_FOUND_CODE = 'P2025';

const runOrDefaultIfNotFound = async (operation, notFoundValue) => {
  try {
    return await operation();
  } catch (error) {
    if (error?.code === RECORD_NOT_FOUND_CODE) return notFoundValue;
    throw error;
  }
};

export const createPrismaMovieRepository = (prisma) => {
  const findAll = () => prisma.movie.findMany({ select: MOVIE_FIELDS, orderBy: { id: 'asc' } });

  const findById = (id) => prisma.movie.findUnique({ where: { id }, select: MOVIE_FIELDS });

  // `has`: la lista de emociones de la película contiene esta emoción.
  const findByEmotion = (emotion) =>
    prisma.movie.findMany({
      where: { emotions: { has: emotion } },
      select: MOVIE_FIELDS,
      orderBy: { id: 'asc' },
    });

  // Solo se piden las emociones de cada película; la lista sin repetidos se construye en el servicio.
  const findAllEmotionLists = async () => {
    const movies = await prisma.movie.findMany({ select: { emotions: true } });
    return movies.map((movie) => movie.emotions);
  };

  const create = (movieData) => prisma.movie.create({ data: movieData, select: MOVIE_FIELDS });

  const update = (id, movieData) =>
    runOrDefaultIfNotFound(
      () => prisma.movie.update({ where: { id }, data: movieData, select: MOVIE_FIELDS }),
      null,
    );

  const remove = (id) =>
    runOrDefaultIfNotFound(async () => {
      await prisma.movie.delete({ where: { id } });
      return true;
    }, false);

  return { findAll, findById, findByEmotion, findAllEmotionLists, create, update, remove };
};
