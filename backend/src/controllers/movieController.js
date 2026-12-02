import { HTTP_STATUS } from '../constants/httpStatus.js';

// Express 5 envía automáticamente al errorHandler los errores de funciones async,
// por eso no hace falta try/catch en los controladores.
export const createMovieController = ({ movieService }) => {
  const getAll = async (req, res) => {
    const movies = await movieService.getAllMovies();
    res.status(HTTP_STATUS.OK).json(movies);
  };

  const getById = async (req, res) => {
    const movie = await movieService.getMovieById(req.params.id);
    res.status(HTTP_STATUS.OK).json(movie);
  };

  const create = async (req, res) => {
    const movie = await movieService.createMovie(req.body);
    res.status(HTTP_STATUS.CREATED).json(movie);
  };

  const update = async (req, res) => {
    const movie = await movieService.updateMovie(req.params.id, req.body);
    res.status(HTTP_STATUS.OK).json(movie);
  };

  const remove = async (req, res) => {
    await movieService.deleteMovie(req.params.id);
    res.status(HTTP_STATUS.NO_CONTENT).end();
  };

  return { getAll, getById, create, update, remove };
};
