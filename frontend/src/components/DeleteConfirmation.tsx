import { useAsyncAction } from '../hooks/useAsyncAction';
import { Button } from './ui/Button';
import { errorTextClass } from './ui/styles';

interface DeleteConfirmationProps {
  itemName: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

export function DeleteConfirmation({ itemName, onConfirm, onCancel }: DeleteConfirmationProps) {
  const { error, isPending: isDeleting, run } = useAsyncAction();

  const handleConfirm = () => run(onConfirm);

  return (
    <div className="flex w-full flex-col gap-2 text-sm">
      <p>¿Borrar «{itemName}»? Esta acción no se puede deshacer.</p>
      {error && (
        <p className={errorTextClass} role="alert">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button onClick={onCancel} disabled={isDeleting}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={handleConfirm} disabled={isDeleting}>
          {isDeleting ? 'Borrando…' : 'Sí, borrar'}
        </Button>
      </div>
    </div>
  );
}
