import { AuthPanel } from './components/AuthPanel';
import { MovieForm } from './components/MovieForm';
import { MovieList } from './components/MovieList';
import { MoodSearch } from './components/MoodSearch';
import { useAuth } from './hooks/useAuth';
import { useMovies } from './hooks/useMovies';

function App() {
  const { movies, isLoading, error, createMovie, updateMovie, deleteMovie } = useMovies();
  const { user, isAdmin } = useAuth();

  return (
    <main>
      <header className="app-header">
        <h1>CINEMOOD</h1>
        <p className="app-tagline">Find a film. Find a perspective.</p>
      </header>

      <AuthPanel />

      {user && <MoodSearch />}

      {isAdmin && (
        <section className="panel" aria-labelledby="create-title">
          <h2 id="create-title">Añadir película</h2>
          <MovieForm submitLabel="Añadir película" onSubmit={createMovie} />
        </section>
      )}

      <section aria-labelledby="catalog-title">
        <h2 id="catalog-title">Catálogo</h2>
        {isLoading && <p className="status">Cargando películas…</p>}
        {error && (
          <p className="status status--error" role="alert">
            {error}
          </p>
        )}
        {!isLoading && !error && (
          <MovieList
            movies={movies}
            canManage={isAdmin}
            onUpdate={updateMovie}
            onDelete={deleteMovie}
          />
        )}
      </section>
    </main>
  );
}

export default App;
