import { useRef, useState } from 'react';
import { recommendationApi } from '../services/recommendationApi';
import { getErrorMessage } from '../utils/getErrorMessage';
import type { Recommendation } from '../types/recommendation';

export const useRecommendation = () => {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Igual que en la búsqueda: solo cuenta la respuesta de la última petición.
  const latestRequestIdRef = useRef(0);

  const requestRecommendation = async (emotion: string) => {
    const requestId = ++latestRequestIdRef.current;
    const isLatestRequest = () => requestId === latestRequestIdRef.current;

    setError(null);
    setIsLoading(true);

    try {
      const data = await recommendationApi.getForEmotion(emotion);
      if (isLatestRequest()) setRecommendation(data);
    } catch (err) {
      if (isLatestRequest()) {
        setRecommendation(null);
        setError(getErrorMessage(err));
      }
    } finally {
      if (isLatestRequest()) setIsLoading(false);
    }
  };

  // Invalida cualquier petición en curso y deja la recomendación vacía.
  const clearRecommendation = () => {
    latestRequestIdRef.current += 1;
    setRecommendation(null);
    setError(null);
    setIsLoading(false);
  };

  return { recommendation, isLoading, error, requestRecommendation, clearRecommendation };
};
