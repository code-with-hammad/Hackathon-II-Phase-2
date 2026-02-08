'use client';

import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';

interface TaskDeleteConfirmProps {
  isOpen: boolean;
  taskTitle: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  isDeleting?: boolean;
}

export function TaskDeleteConfirm({
  isOpen,
  taskTitle,
  onConfirm,
  onCancel,
  isDeleting = false,
}: TaskDeleteConfirmProps) {
  const handleConfirm = async () => {
    await onConfirm();
  };

  return (
    <Modal
      isOpen={isOpen}
      title="Delete Task"
      onClose={onCancel}
      closeOnEscape={!isDeleting}
      closeOnBackdrop={!isDeleting}
      footer={
        <div className="flex gap-3 justify-end">
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            loading={isDeleting}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete Task'}
          </Button>
        </div>
      }
    >
      <p className="text-[var(--color-light-text)]/70">
        Are you sure you want to delete this task? This action cannot be undone.
      </p>
      <p className="text-[var(--color-light-text)] font-semibold mt-3 break-words">"{taskTitle}"</p>
    </Modal>
  );
}
