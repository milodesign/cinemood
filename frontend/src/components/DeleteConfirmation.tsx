import { useAsyncAction } from '../hooks/useAsyncAction';

interface DeleteConfirmationProps {
  itemName: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

export function DeleteConfirmation({ itemName, onConfirm, onCancel }: DeleteConfirmationProps) {
  const { error, isPending: isDeleting, run } = useAsyncAction();

  const handleConfirm = () => run(onConfirm);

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
