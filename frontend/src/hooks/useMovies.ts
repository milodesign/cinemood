import { useEffect, useState } from 'react';
import { movieApi } from '../services/movieApi';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { Movie, MovieInput } from '../types/movie';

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

  // Los errores no se capturan aquí: los recibe el formulario para mostrárselos al usuario.
  const createMovie = async (movieInput: MovieInput) => {
    const createdMovie = await movieApi.create(movieInput);
    setMovies((currentMovies) => [...currentMovies, createdMovie]);
  };

  const updateMovie = async (id: number, movieInput: MovieInput) => {
    const updatedMovie = await movieApi.update(id, movieInput);
    setMovies((currentMovies) =>
      currentMovies.map((movie) => (movie.id === id ? updatedMovie : movie)),
    );
  };

  const deleteMovie = async (id: number) => {
    await movieApi.remove(id);
    setMovies((currentMovies) => currentMovies.filter((movie) => movie.id !== id));
  };

  return { movies, isLoading, error, createMovie, updateMovie, deleteMovie };
};
