import { useEffect, useRef, useState } from 'react';
import { movieApi } from '../services/movieApi';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { Movie } from '../types/movie';

export const useMoodSearch = () => {
  const [emotions, setEmotions] = useState<string[]>([]);
  const [isLoadingEmotions, setIsLoadingEmotions] = useState(true);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [results, setResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Número de la última búsqueda: si el usuario pulsa dos emociones seguidas,
  // se ignora la respuesta que llegue tarde de la búsqueda anterior.
  const latestSearchIdRef = useRef(0);

  useEffect(() => {
    let isActive = true;

    movieApi
      .getEmotions()
      .then((data) => {
        if (isActive) setEmotions(data);
      })
      .catch((err: unknown) => {
        if (isActive) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (isActive) setIsLoadingEmotions(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  // Devuelve las películas encontradas, o null si otra búsqueda más reciente la ha sustituido.
  const searchByEmotion = async (emotion: string): Promise<Movie[] | null> => {
    const searchId = ++latestSearchIdRef.current;
    const isLatestSearch = () => searchId === latestSearchIdRef.current;

    setSelectedEmotion(emotion);
    setError(null);
    setIsSearching(true);

    try {
      const movies = await movieApi.searchByEmotion(emotion);
      if (!isLatestSearch()) return null;
      setResults(movies);
      return movies;
    } catch (err) {
      if (isLatestSearch()) {
        setResults([]);
        setError(getErrorMessage(err));
      }
      return null;
    } finally {
      if (isLatestSearch()) setIsSearching(false);
    }
  };

  return {
    emotions,
    isLoadingEmotions,
    selectedEmotion,
    results,
    isSearching,
    error,
    searchByEmotion,
  };
};
