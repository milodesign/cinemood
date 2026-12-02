import { apiRequest } from './apiClient';
import type { Movie, MovieInput } from '../types/movie';

const MOVIES_PATH = '/api/movies';

const moviePath = (id: number) => `${MOVIES_PATH}/${id}`;

export const movieApi = {
  getAll: () => apiRequest<Movie[]>(MOVIES_PATH),
  getById: (id: number) => apiRequest<Movie>(moviePath(id)),
  create: (movie: MovieInput) => apiRequest<Movie>(MOVIES_PATH, { method: 'POST', body: movie }),
  update: (id: number, movie: MovieInput) =>
    apiRequest<Movie>(moviePath(id), { method: 'PUT', body: movie }),
  remove: (id: number) => apiRequest<void>(moviePath(id), { method: 'DELETE' }),
};
