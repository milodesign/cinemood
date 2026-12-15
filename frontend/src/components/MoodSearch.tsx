import { MovieCard } from './MovieCard';
import { RecommendationCard } from './RecommendationCard';
import { useMoodSearch } from '../hooks/useMoodSearch';
import { useRecommendation } from '../hooks/useRecommendation';
import type { Movie } from '../types/movie';
import {
  errorTextClass,
  movieGridClass,
  panelClass,
  sectionTitleClass,
  statusTextClass,
} from './ui/styles';

const EMOTION_OPTION_BASE =
  'cursor-pointer rounded-full border border-gold px-4 py-1.5 capitalize transition-colors';
const EMOTION_OPTION_SELECTED = 'bg-gold font-semibold text-ink';
const EMOTION_OPTION_IDLE = 'text-gold hover:bg-gold/10';

interface MoodSearchResultsProps {
  emotion: string;
  movies: Movie[];
}

function MoodSearchResults({ emotion, movies }: MoodSearchResultsProps) {
  // Respuesta controlada cuando no hay películas para esa emoción (REQ-REC-04).
  if (movies.length === 0) {
    return (
      <p className={statusTextClass}>
        Todavía no tenemos películas para cuando te sientes «{emotion}». Prueba con otra emoción.
      </p>
    );
  }

  return (
    <>
      <p className="mb-4">
        Todas las películas para cuando te sientes <strong>{emotion}</strong>:
      </p>
      <ul className={movieGridClass}>
        {movies.map((movie) => (
          <li key={movie.id}>
            <MovieCard movie={movie} />
          </li>
        ))}
      </ul>
    </>
  );
}

export function MoodSearch() {
  const {
    emotions,
    isLoadingEmotions,
    selectedEmotion,
    results,
    isSearching,
    error,
    searchByEmotion,
  } = useMoodSearch();
  const {
    recommendation,
    isLoading: isRecommending,
    error: recommendationError,
    requestRecommendation,
    clearRecommendation,
  } = useRecommendation();

  // Primero se busca; solo si hay películas se pide la recomendación a la IA.
  const handleSelectEmotion = async (emotion: string) => {
    const movies = await searchByEmotion(emotion);
    if (movies === null) return; // Otra emoción más reciente ya está en curso.

    if (movies.length > 0) {
      await requestRecommendation(emotion);
    } else {
      clearRecommendation();
    }
  };

  const showResults = selectedEmotion && !isSearching && !error;

  return (
    <section className={panelClass} aria-labelledby="mood-search-title">
      <h2 id="mood-search-title" className={sectionTitleClass}>
        ¿Cómo te sientes hoy?
      </h2>

      {isLoadingEmotions && <p className={statusTextClass}>Cargando emociones…</p>}

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Elige cómo te sientes">
        {emotions.map((emotion) => {
          const isSelected = emotion === selectedEmotion;
          return (
            <button
              key={emotion}
              type="button"
              className={`${EMOTION_OPTION_BASE} ${
                isSelected ? EMOTION_OPTION_SELECTED : EMOTION_OPTION_IDLE
              }`}
              aria-pressed={isSelected}
              onClick={() => handleSelectEmotion(emotion)}
            >
              {emotion}
            </button>
          );
        })}
      </div>

      {isSearching && <p className={statusTextClass}>Buscando películas…</p>}
      {error && (
        <p className={errorTextClass} role="alert">
          {error}
        </p>
      )}

      {showResults && (
        <>
          {isRecommending && (
            <p className={`${statusTextClass} mb-6`}>Preparando tu recomendación…</p>
          )}
          {recommendationError && (
            <p className={`${errorTextClass} mb-6`} role="alert">
              {recommendationError}
            </p>
          )}
          {recommendation && !isRecommending && (
            <RecommendationCard
              recommendation={recommendation}
              onRequestAnother={() => requestRecommendation(selectedEmotion)}
            />
          )}
          <MoodSearchResults emotion={selectedEmotion} movies={results} />
        </>
      )}
    </section>
  );
}
