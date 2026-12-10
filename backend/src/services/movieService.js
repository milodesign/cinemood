import { HttpError } from '../errors/HttpError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { validateMovieData, parseMovieId, parseEmotion } from '../validators/movieValidator.js';

const MOVIE_NOT_FOUND_MESSAGE = 'Película no encontrada';
const SPANISH_LOCALE = 'es';

const ensureFound = (result) => {
  if (!result) throw new HttpError(HTTP_STATUS.NOT_FOUND, MOVIE_NOT_FOUND_MESSAGE);
  return result;
};

export const createMovieService = ({ movieRepository }) => {
  const getAllMovies = () => movieRepository.findAll();

  const getMovieById = async (rawId) => {
    const movie = await movieRepository.findById(parseMovieId(rawId));
    return ensureFound(movie);
  };

  const searchByEmotion = (rawEmotion) => movieRepository.findByEmotion(parseEmotion(rawEmotion));

  // Une las emociones de todas las películas, sin repetidos y en orden alfabético.
  const getAvailableEmotions = async () => {
    const emotionLists = await movieRepository.findAllEmotionLists();
    const uniqueEmotions = new Set(emotionLists.flat());
    return [...uniqueEmotions].sort((a, b) => a.localeCompare(b, SPANISH_LOCALE));
  };

  const createMovie = (data) => movieRepository.create(validateMovieData(data));

  const updateMovie = async (rawId, data) => {
    const id = parseMovieId(rawId);
    const updatedMovie = await movieRepository.update(id, validateMovieData(data));
    return ensureFound(updatedMovie);
  };

  const deleteMovie = async (rawId) => {
    const wasDeleted = await movieRepository.remove(parseMovieId(rawId));
    ensureFound(wasDeleted);
  };

  return {
    getAllMovies,
    getMovieById,
    searchByEmotion,
    getAvailableEmotions,
    createMovie,
    updateMovie,
    deleteMovie,
  };
};
