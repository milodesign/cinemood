import { apiRequest } from './apiClient';
import type { Movie, MovieInput } from '../types/movie';

const MOVIES_PATH = '/api/movies';

const moviePath = (id: number) => `${MOVIES_PATH}/${id}`;

export const movieApi = {
  getAll: () => apiRequest<Movie[]>(MOVIES_PATH),
  getById: (id: number) => apiRequest<Movie>(moviePath(id)),
  getEmotions: () => apiRequest<string[]>(`${MOVIES_PATH}/emotions`),
  // encodeURIComponent protege la URL si la emoción tiene espacios, tildes o símbolos.
  searchByEmotion: (emotion: string) =>
    apiRequest<Movie[]>(`${MOVIES_PATH}/search?emotion=${encodeURIComponent(emotion)}`),
  create: (movie: MovieInput) => apiRequest<Movie>(MOVIES_PATH, { method: 'POST', body: movie }),
  update: (id: number, movie: MovieInput) =>
    apiRequest<Movie>(moviePath(id), { method: 'PUT', body: movie }),
  remove: (id: number) => apiRequest<void>(moviePath(id), { method: 'DELETE' }),
};
