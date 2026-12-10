import { useState } from 'react';
import { getErrorMessage } from '../utils/getErrorMessage';

// Receta común de formularios y confirmaciones: marcar "en curso", ejecutar la acción
// y guardar el mensaje si falla. Devuelve true si la acción terminó bien.
export const useAsyncAction = () => {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const run = async (action: () => Promise<void>): Promise<boolean> => {
    setError(null);
    setIsPending(true);

    try {
      await action();
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setIsPending(false);
    }
  };

  return { error, isPending, run };
};
