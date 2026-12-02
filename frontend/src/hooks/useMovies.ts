import { useEffect, useState } from 'react';
import { movieApi } from '../services/movieApi';
import type { Movie } from '../types/movie';

const UNEXPECTED_ERROR_MESSAGE = 'Ha ocurrido un error inesperado';

const getErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : UNEXPECTED_ERROR_MESSAGE;

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Evita actualizar el estado si el componente se desmonta antes de que llegue la respuesta.
    let isActive = true;

    movieApi
      .getAll()
      .then((data) => {
        if (isActive) setMovies(data);
      })
      .catch((err: unknown) => {
        if (isActive) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  return { movies, isLoading, error };
};
