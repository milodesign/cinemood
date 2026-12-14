import { apiRequest } from './apiClient';
import type { Recommendation } from '../types/recommendation';

export const recommendationApi = {
  getForEmotion: (emotion: string) =>
    apiRequest<Recommendation>(`/api/recommendations?emotion=${encodeURIComponent(emotion)}`),
};
