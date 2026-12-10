import { MovieCard } from './MovieCard';
import { useMoodSearch } from '../hooks/useMoodSearch';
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
        Películas para cuando te sientes <strong>{emotion}</strong>:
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
              onClick={() => searchByEmotion(emotion)}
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
      {showResults && <MoodSearchResults emotion={selectedEmotion} movies={results} />}
    </section>
  );
}
