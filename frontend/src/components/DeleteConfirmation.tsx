import { useState } from 'react';
import { getErrorMessage } from '../utils/getErrorMessage';

interface DeleteConfirmationProps {
  itemName: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

export function DeleteConfirmation({ itemName, onConfirm, onCancel }: DeleteConfirmationProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Si el borrado va bien, este componente desaparece con la película,
  // por eso solo se restablece `isDeleting` cuando hay un error.
  const handleConfirm = async () => {
    setError(null);
    setIsDeleting(true);

    try {
      await onConfirm();
    } catch (err) {
      setError(getErrorMessage(err));
      setIsDeleting(false);
    }
  };

  return (
    <div className="delete-confirmation">
      <p>¿Borrar «{itemName}»? Esta acción no se puede deshacer.</p>
      {error && (
        <p className="status status--error" role="alert">
          {error}
        </p>
      )}
      <div className="delete-confirmation__actions">
        <button type="button" className="button" onClick={onCancel} disabled={isDeleting}>
          Cancelar
        </button>
        <button
          type="button"
          className="button button--danger"
          onClick={handleConfirm}
          disabled={isDeleting}
        >
          {isDeleting ? 'Borrando…' : 'Sí, borrar'}
        </button>
      </div>
    </div>
  );
}
