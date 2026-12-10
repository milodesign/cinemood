// Devuelve copias para que nadie fuera del repositorio modifique los datos guardados.
const clone = (movie) => structuredClone(movie);

const getNextId = (movies) => movies.reduce((maxId, movie) => Math.max(maxId, movie.id), 0) + 1;

export const createInMemoryMovieRepository = (initialMovies = []) => {
  const movies = initialMovies.map(clone);
  let nextId = getNextId(movies);

  const findIndexById = (id) => movies.findIndex((movie) => movie.id === id);

  const findAll = async () => movies.map(clone);

  const findById = async (id) => {
    const movie = movies.find((item) => item.id === id);
    return movie ? clone(movie) : null;
  };

  const findByEmotion = async (emotion) =>
    movies.filter((movie) => movie.emotions.includes(emotion)).map(clone);

  const findAllEmotionLists = async () => movies.map((movie) => [...movie.emotions]);

  const create = async (movieData) => {
    const movie = { id: nextId++, ...clone(movieData) };
    movies.push(movie);
    return clone(movie);
  };

  const update = async (id, movieData) => {
    const index = findIndexById(id);
    if (index === -1) return null;

    movies[index] = { ...movies[index], ...clone(movieData), id };
    return clone(movies[index]);
  };

  const remove = async (id) => {
    const index = findIndexById(id);
    if (index === -1) return false;

    movies.splice(index, 1);
    return true;
  };

  return { findAll, findById, findByEmotion, findAllEmotionLists, create, update, remove };
};
