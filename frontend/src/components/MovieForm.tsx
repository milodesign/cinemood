import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { useAsyncAction } from '../hooks/useAsyncAction';
import type { MovieInput } from '../types/movie';
import { Button } from './ui/Button';
import { errorTextClass, fieldClass, inputClass } from './ui/styles';

// En el formulario todo es texto; se convierte a MovieInput solo al enviar.
interface MovieFormValues {
  title: string;
  year: string;
  director: string;
  synopsis: string;
  emotions: string;
}

interface MovieFormProps {
  initialMovie?: MovieInput;
  submitLabel: string;
  onSubmit: (movie: MovieInput) => Promise<void>;
  onCancel?: () => void;
}

const FIRST_FILM_YEAR = 1888;
const EMOTION_SEPARATOR = ',';

const EMPTY_FORM: MovieFormValues = {
  title: '',
  year: '',
  director: '',
  synopsis: '',
  emotions: '',
};

const toFormValues = (movie?: MovieInput): MovieFormValues =>
  movie
    ? {
        title: movie.title,
        year: String(movie.year),
        director: movie.director,
        synopsis: movie.synopsis,
        emotions: movie.emotions.join(`${EMOTION_SEPARATOR} `),
      }
    : EMPTY_FORM;

const toMovieInput = (values: MovieFormValues): MovieInput => ({
  title: values.title,
  year: Number(values.year),
  director: values.director,
  synopsis: values.synopsis,
  emotions: values.emotions
    .split(EMOTION_SEPARATOR)
    .map((emotion) => emotion.trim())
    .filter(Boolean),
});

export function MovieForm({ initialMovie, submitLabel, onSubmit, onCancel }: MovieFormProps) {
  const [values, setValues] = useState(() => toFormValues(initialMovie));
  const { error, isPending: isSubmitting, run } = useAsyncAction();

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const succeeded = await run(() => onSubmit(toMovieInput(values)));
    if (succeeded) setValues(toFormValues(initialMovie));
  };

  return (
    // @container: las columnas dependen del ancho del formulario, no de la pantalla.
    // Así funciona igual arriba (ancho) que dentro de una tarjeta al editar (estrecho).
    <form className="@container" onSubmit={handleSubmit}>
      <div className="grid gap-4 @lg:grid-cols-3">
        <label className={fieldClass}>
          <span>Título</span>
          <input
            name="title"
            className={inputClass}
            value={values.title}
            onChange={handleChange}
            required
          />
        </label>

        <label className={fieldClass}>
          <span>Año</span>
          <input
            name="year"
            className={inputClass}
            type="number"
            min={FIRST_FILM_YEAR}
            value={values.year}
            onChange={handleChange}
            required
          />
        </label>

        <label className={fieldClass}>
          <span>Director</span>
          <input
            name="director"
            className={inputClass}
            value={values.director}
            onChange={handleChange}
            required
          />
        </label>

        <label className={`${fieldClass} col-span-full`}>
          <span>Sinopsis</span>
          <textarea
            name="synopsis"
            className={inputClass}
            rows={3}
            value={values.synopsis}
            onChange={handleChange}
            required
          />
        </label>

        <label className={`${fieldClass} col-span-full`}>
          <span>Emociones (separadas por comas)</span>
          <input
            name="emotions"
            className={inputClass}
            placeholder="triste, ansioso"
            value={values.emotions}
            onChange={handleChange}
            required
          />
        </label>

        {error && (
          <p className={`${errorTextClass} col-span-full`} role="alert">
            {error}
          </p>
        )}

        <div className="col-span-full flex justify-end gap-2">
          {onCancel && (
            <Button onClick={onCancel} disabled={isSubmitting}>
              Cancelar
            </Button>
          )}
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}
