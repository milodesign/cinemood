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

  const searchByEmotion = async (req, res) => {
    const movies = await movieService.searchByEmotion(req.query.emotion);
    res.status(HTTP_STATUS.OK).json(movies);
  };

  const getEmotions = async (req, res) => {
    const emotions = await movieService.getAvailableEmotions();
    res.status(HTTP_STATUS.OK).json(emotions);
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

  return { getAll, getById, searchByEmotion, getEmotions, create, update, remove };
};
