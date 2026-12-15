import { AuthPanel } from './components/AuthPanel';
import { MovieForm } from './components/MovieForm';
import { MovieList } from './components/MovieList';
import { MoodSearch } from './components/MoodSearch';
import {
  errorTextClass,
  panelClass,
  sectionTitleClass,
  statusTextClass,
} from './components/ui/styles';
import { useAuth } from './hooks/useAuth';
import { useMovies } from './hooks/useMovies';

function App() {
  const { movies, isLoading, error, createMovie, updateMovie, deleteMovie } = useMovies();
  const { user, isAdmin } = useAuth();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-semibold tracking-[0.2em] text-gold sm:text-5xl">
          CINEMOOD
        </h1>
        <p className="mt-2 text-muted">Find a film. Find a perspective.</p>
      </header>

      <main className="space-y-8">
        <AuthPanel />

        {user && <MoodSearch />}

        {isAdmin && (
          <section className={panelClass} aria-labelledby="create-title">
            <h2 id="create-title" className={sectionTitleClass}>
              Añadir película
            </h2>
            <MovieForm submitLabel="Añadir película" onSubmit={createMovie} />
          </section>
        )}

        <section aria-labelledby="catalog-title">
          <h2 id="catalog-title" className={sectionTitleClass}>
            Catálogo
          </h2>
          {isLoading && <p className={statusTextClass}>Cargando películas…</p>}
          {error && (
            <p className={errorTextClass} role="alert">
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
    </div>
  );
}

export default App;
