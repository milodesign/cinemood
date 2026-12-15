// Combinaciones de clases de Tailwind que se repiten en varios componentes (DRY).
export const panelClass = 'rounded-xl border border-line bg-surface p-5 sm:p-6';

export const sectionTitleClass = 'mb-4 text-xl font-semibold text-cream';

export const fieldClass = 'flex flex-col gap-1 text-sm text-muted';

export const inputClass =
  'rounded-lg border border-line bg-ink px-3 py-2 text-base text-cream ' +
  'focus:outline-2 focus:outline-offset-1 focus:outline-gold';

export const statusTextClass = 'text-muted';

export const errorTextClass = 'text-danger';

export const cardClass = 'flex h-full flex-col rounded-xl border border-line bg-surface p-4';

// 1 columna en móvil, 2 en tablet y 3 en escritorio.
export const movieGridClass = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3';
