import { MovieCard } from './MovieCard';
import { RecommendationCard } from './RecommendationCard';
import { useMoodSearch } from '../hooks/useMoodSearch';
import { useRecommendation } from '../hooks/useRecommendation';
import type { Movie } from '../types/movie';

interface MoodSearchResultsProps {
  emotion: string;
  movies: Movie[];
}

function MoodSearchResults({ emotion, movies }: MoodSearchResultsProps) {
  // Respuesta controlada cuando no hay películas para esa emoción (REQ-REC-04).
  if (movies.length === 0) {
    return (
      <p className="status">
        Todavía no tenemos películas para cuando te sientes «{emotion}». Prueba con otra emoción.
      </p>
    );
  }

  return (
    <>
      <p className="mood-search__summary">
        Todas las películas para cuando te sientes <strong>{emotion}</strong>:
      </p>
      <ul className="movie-list">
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
    <section className="panel mood-search" aria-labelledby="mood-search-title">
      <h2 id="mood-search-title">¿Cómo te sientes hoy?</h2>

      {isLoadingEmotions && <p className="status">Cargando emociones…</p>}

      <div className="emotion-picker" role="group" aria-label="Elige cómo te sientes">
        {emotions.map((emotion) => {
          const isSelected = emotion === selectedEmotion;
          return (
            <button
              key={emotion}
              type="button"
              className={isSelected ? 'emotion-option emotion-option--selected' : 'emotion-option'}
              aria-pressed={isSelected}
              onClick={() => handleSelectEmotion(emotion)}
            >
              {emotion}
            </button>
          );
        })}
      </div>

      {isSearching && <p className="status">Buscando películas…</p>}
      {error && (
        <p className="status status--error" role="alert">
          {error}
        </p>
      )}

      {showResults && (
        <>
          {isRecommending && <p className="status">Preparando tu recomendación…</p>}
          {recommendationError && (
            <p className="status status--error" role="alert">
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
